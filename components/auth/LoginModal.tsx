import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import Input from "../ui/Input";
import Button from "../ui/Button";

export default function LoginModal({
  setShowModal,
}: {
  setShowModal: (showModal: boolean) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const supabase = createClient();

  const closeModal = () => {
    setShowModal(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    let error = null;

    if (mode === "login") {
      ({ error } = await supabase.auth.signInWithPassword({
        email,
        password,
      }));
    } else {
      ({ error } = await supabase.auth.signUp({
        email,
        password,
      }));
    }

    if (!error) {
      closeModal();
    } else {
      setErrorMessage(error.message ?? "An unknown error occurred");
    }
  };

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-ground/80 p-4">
      <div
        id="login-modal"
        className="w-full max-w-sm rounded-2xl border border-line bg-surface p-6"
      >
        <h2 className="mb-4 text-[22px] font-semibold">
          {mode === "login" ? "Login" : "Signup"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm text-fg-muted"
            >
              Email
            </label>
            <Input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm text-fg-muted"
            >
              Password
            </label>
            <Input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" variant="primary" className="w-full">
            {mode === "login" ? "Login" : "Signup"}
          </Button>
        </form>
        <p className="mt-4 text-sm text-fg-muted">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="cursor-pointer font-medium text-accent hover:text-accent-hover"
          >
            {mode === "login" ? "Signup" : "Login"}
          </button>
        </p>
        {errorMessage && (
          <p className="mt-4 text-center text-sm text-bad">{errorMessage}</p>
        )}
        <Button
          onClick={closeModal}
          variant="secondary"
          className="mt-4 w-full"
        >
          Close
        </Button>
      </div>
    </div>
  );
}
