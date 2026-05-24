"use client";

import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";

const inputClass =
  "w-full border border-border bg-bg px-4 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("admin_token", "aurum_admin");
      router.push("/admin");
      return;
    }

    setError("Invalid credentials");
  };

  return (
    <div className="grid min-h-screen place-items-center bg-bg px-5 pt-20">
      <form onSubmit={submit} className="w-full max-w-md border border-gold/40 bg-surface p-8 shadow-gold">
        <div className="mx-auto mb-5 grid h-14 w-14 place-items-center border border-gold text-gold">
          <LockKeyhole />
        </div>
        <h1 className="text-center font-display text-4xl">Admin Login</h1>
        <p className="mt-3 text-center text-sm text-muted">
          Sign in with the hardcoded dashboard credentials.
        </p>
        <div className="mt-7 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              Username
            </span>
            <input name="username" className={inputClass} autoComplete="username" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              Password
            </span>
            <input name="password" className={inputClass} type="password" autoComplete="current-password" />
          </label>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
          <Button className="w-full" type="submit">
            Enter Dashboard
          </Button>
        </div>
      </form>
    </div>
  );
}
