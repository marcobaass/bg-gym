"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";

import LoginModal from "@/components/auth/LoginModal";
import Button from "../ui/Button";

export default function Login() {
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const supabase = createClient();

  useEffect(() => {
    // Fetch user on mount
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    fetchUser();

    // Unsubscribe from auth state changes on unmount
    return () => subscription.unsubscribe();
  }, [supabase]);

  return (
    <>
      {user ? (
        // User is logged in
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-fg-muted md:inline">
            {user.email}
          </span>
          <Button variant="secondary" onClick={() => supabase.auth.signOut()}>
            Logout
          </Button>
        </div>
      ) : (
        // User is not logged in
        <Button variant="secondary" onClick={() => setShowModal(true)}>
          Login
        </Button>
      )}
      {showModal && <LoginModal setShowModal={setShowModal} />}
    </>
  );
}
