"use client";

import Image from "next/image";
import { useAuth } from "@/components/AuthProvider";
import { useState } from "react";

export default function Header() {
  const { authed, loading, welcomeName, login, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onLogin() {
    setError(null);
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (!res.ok) setError(res.message ?? "Login failed");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-black/10 bg-white">
            <Image src="/images/logo.jpg" alt="MLC Horizon logo" fill className="object-cover" priority />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-black">
            <span className="bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-600 bg-clip-text text-transparent">
              MLC Horizon Superannuation
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {authed && (
            <div className="hidden rounded-full border border-black/10 bg-white px-3 py-1 text-sm font-semibold text-black sm:block">
              Welcome {welcomeName}
            </div>
          )}

          {!authed ? (
            <div className="flex items-center gap-2">
              <input
                className="hidden w-56 rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-black/30 sm:block"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
              />
              <input
                className="hidden w-48 rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-black/30 sm:block"
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                onClick={onLogin}
                disabled={loading || submitting}
                className="rounded-xl bg-black px-4 py-2 text-sm font-bold text-white hover:bg-black/90 disabled:opacity-50"
              >
                {submitting ? "Logging in..." : "Login"}
              </button>
            </div>
          ) : (
            <button
              onClick={logout}
              disabled={loading}
              className="rounded-xl bg-black px-4 py-2 text-sm font-bold text-white hover:bg-black/90 disabled:opacity-50"
            >
              Logout
            </button>
          )}
        </div>
      </div>

      {!authed && (
        <div className="mx-auto max-w-6xl px-4 pb-3">
          <div className="rounded-2xl border border-black/10 bg-gradient-to-r from-yellow-50 to-orange-50 px-4 py-3 text-sm text-black">
            <div className="font-semibold">Login required to view account information.</div>
            <div className="mt-1 text-black/70 sm:hidden">
              Tip: rotate to landscape or use desktop view to see the header login fields. (We’ll add a mobile login panel next.)
            </div>
            {error && <div className="mt-2 font-semibold text-red-600">{error}</div>}
          </div>
        </div>
      )}
    </header>
  );
}
