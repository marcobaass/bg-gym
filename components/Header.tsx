import Link from "next/link";

import Login from "./auth/Login";

export default function Header() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold">
          Backgammon Gym
        </Link>
        <Login />
      </div>
    </header>
  );
}
