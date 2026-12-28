"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { SessionsByCategory, UserLibrary } from "@/types/board";
import {
  importLocalStorageToSupabase,
  getCategoryAverageScore,
} from "@/utils/userLibrary";
import Link from "next/link";
import { useState, useEffect } from "react";
import Login from "@/components/auth/Login";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";
import {
  deleteCategory,
  getUserLibrary,
  getSessionHistory,
  canUserEditCategory,
} from "@/utils/repository";
import CategoryCard from "@/components/CategoryCard";

function lastFinishedAtMs(
  sessionsByCategory: SessionsByCategory,
  categoryId: string,
): number {
  const sessions = sessionsByCategory[categoryId] ?? [];
  if (sessions.length === 0) return -Infinity; // never trained
  return Math.max(...sessions.map((s) => s.finishedAt));
}

const PositionsPerSessionSelect = dynamic(
  () => import("@/components/PositionsPerSessionSelect"),
  { ssr: false },
);

export default function Home() {
  const [userLibrary, setUserLibrary] = useState<UserLibrary>();
  const [sessionHistory, setSessionHistory] = useState<SessionsByCategory>({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    "default",
  );
  const [user, setUser] = useState<User | null>(null);

  const supabase = createClient();

  //User data from Supabase
  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };
    fetchUser();

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    // Unsubscribe from auth state changes on unmount
    return () => subscription.unsubscribe();
  }, [supabase]);

  //User data from localStorage or Supabase
  useEffect(() => {
    async function fetchData() {
      if (user) {
        await importLocalStorageToSupabase(supabase, user.id);
      }

      const userLibrary = await getUserLibrary(supabase, user);
      const sessionHistory = await getSessionHistory(supabase, user);
      setUserLibrary(userLibrary);
      setSessionHistory(sessionHistory);
    }
    fetchData();
  }, [user, supabase]);

  /**
   * Sorting category cards
   */
  // const sortedCategories = [...(userLibrary?.library ?? [])];
  const defaultCategories = (userLibrary?.library ?? []).filter(
    (category) => category.category.visibility === "system",
  );
  const yourCategories = (userLibrary?.library ?? []).filter(
    (category) => category.category.visibility === "private",
  );

  yourCategories.sort((a, b) => {
    const nameTieBreak = () =>
      a.category.name.localeCompare(b.category.name, undefined, {
        sensitivity: "base",
      });
    switch (selectedCategory) {
      case "default":
        return nameTieBreak();
      case "weakest": {
        const primary =
          (getCategoryAverageScore(sessionHistory, a.category.id) ?? 0) -
          (getCategoryAverageScore(sessionHistory, b.category.id) ?? 0);
        if (primary !== 0) return primary;
        return nameTieBreak();
      }
      case "most": {
        const primary = b.positions.length - a.positions.length;
        if (primary !== 0) return primary;
        return nameTieBreak();
      }
      case "recently": {
        const aLast = lastFinishedAtMs(sessionHistory, a.category.id);
        const bLast = lastFinishedAtMs(sessionHistory, b.category.id);
        const primary = bLast - aLast; // more recent first
        if (primary !== 0) return primary;
        return nameTieBreak();
      }
      case "longest": {
        const aLast = lastFinishedAtMs(sessionHistory, a.category.id);
        const bLast = lastFinishedAtMs(sessionHistory, b.category.id);
        const primary = aLast - bLast; // older/smaller timestamp first (never-trained = -Infinity goes first)
        if (primary !== 0) return primary;
        return nameTieBreak();
      }
      default:
        return nameTieBreak();
    }
  });

  // todo: implement modal or dialog for confirmation instead of window.confirm
  const handleDeleteCategory = async (categoryId: string) => {
    if (window.confirm("Do you really want to delete this category?")) {
      const hasDeletedCategory = await deleteCategory(
        supabase,
        user,
        categoryId,
      );
      if (!hasDeletedCategory) {
        alert("Could not delete category.");
        return;
      }
      setUserLibrary(await getUserLibrary(supabase, user));
      setSessionHistory(await getSessionHistory(supabase, user));
    }
  };

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-4 mt-10">
      <Login />
      <h1 className="text-2xl font-bold">Welcome to the Backgammon Gym</h1>

      {/* Dropdown for positions per session */}

      <div className="flex items-center justify-start gap-2">
        <h2 className="text-lg font-bold">
          Pick a category and start training
        </h2>
        <PositionsPerSessionSelect />
        <h2 className="text-lg font-bold">Positions</h2>
      </div>

      <section className="space-y-4">
        <h2 className="text-[22px] font-semibold">Default Categories</h2>
        {/* Default Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {defaultCategories.map((categories) => {
            const categoryId = categories.category.id;
            const sessions = sessionHistory[categoryId] ?? [];
            const avgScore = getCategoryAverageScore(
              sessionHistory,
              categoryId,
            );

            return (
              <CategoryCard
                key={categoryId}
                entry={categories}
                sessions={sessions}
                avgScore={avgScore}
                canDelete={canUserEditCategory(
                  user,
                  categories.category.visibility || "system",
                )}
                onDelete={() => handleDeleteCategory(categoryId)}
              />
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-[22px] font-semibold">Your Categories</h2>
        {/* Filter categories */}

        <select
          className="border border-gray-300 px-2 py-1 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:outline-none transition duration-150 ease-in-out mb-4 focus:ring-indigo-500 focus:border-indigo-500"
          value={selectedCategory ?? "default"}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setSelectedCategory(e.target.value)
          }
        >
          <option value="default">Default</option>
          <option value="weakest">Weakest first</option>
          <option value="longest">Longest untrained</option>
          <option value="recently">Recently trained</option>
          <option value="most">Most positions</option>
        </select>

        {/* Show the filtered/sorted categories */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {yourCategories.map((categories) => {
            const categoryId = categories.category.id;
            const sessions = sessionHistory[categoryId] ?? [];
            const avgScore = getCategoryAverageScore(
              sessionHistory,
              categoryId,
            );

            return (
              <CategoryCard
                key={categoryId}
                entry={categories}
                sessions={sessions}
                avgScore={avgScore}
                canDelete={true}
                onDelete={() => handleDeleteCategory(categoryId)}
              />
            );
          })}

          {/* save position card */}
          <Link href="/parser">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 cursor-pointer">
              <div className="rounded-lg shadow-md p-4 bg-green-50">
                <h3 className="text-lg font-bold">+</h3>
                <p className="text-gray-600">Save positions</p>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
