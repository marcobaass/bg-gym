"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ParserInput from "@/components/ParserInput";
import Link from "next/link";

export default function page() {
  return (
    <>
      <Header />
      <div className="mx-auto mt-4 max-w-xl w-full space-y-4 p-4">
        <Link
          href="/"
          className="text-sm text-fg-muted hover:text-fg inline-block"
        >
          ← Back to Home
        </Link>
        <h1 className="text-[28px] font-semibold">Save a position</h1>
        <ParserInput />
      </div>
      <Footer />
    </>
  );
}
