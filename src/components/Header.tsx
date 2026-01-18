"use client";

import Image from "next/image";
import { useAuth } from "@/components/AuthProvider";
import { useEffect, useState } from "react";

export default function Header() {
  const { authed, loading, welcomeName, login, logout } = useAuth();

  const [open, setOpen] = useState(false);

  const [email, setEmail] = useState("chris.smal@santos.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (authed) {
      setOpen(false);
      setPassword("");
      setError(null);
    }
  }, [authed]);

  async function onLogin() {
    setError(null);
    setSubmitting(true);
    const res = await login(email.trim(), password);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.message ?? "Login failed");
      return;
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-black/10 bg-white">
            <Image
              src="/images/logo.jpg"
              alt="MLC Horizon logo"
              fill
              className="object-cover"
              priority
            />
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
            <button
              onClick={() => setOpen((v) => !v)}
              disabled={loading}
              className="rounded-xl bg-black px-4 py-2 text-sm font-bold text-white hover:bg-black/90 disabled:opacity-50"
            >
              Login
            </button>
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

      {!authed && open && (
        <div className="mx-auto max-w-6xl px-4 pb-4">
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-r from-yellow-50 to-orange-50 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="text-sm font-black text-black">Secure Login</div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1 text-xs font-bold text-black/70 hover:bg-black/5"
              >
                Close
              </button>
            </div>

            <div className="grid gap-3 px-4 pb-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-black/60">
                  Email
                </label>
                <input
                  className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-black/30"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-black/60">
                  Password
                </label>
                <input
                  className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-black/30"
                  placeholder="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              <button
                onClick={onLogin}
                disabled={loading || submitting}
                className="h-10 rounded-xl bg-black px-5 text-sm font-bold text-white hover:bg-black/90 disabled:opacity-50"
              >
                {submitting ? "Logging in..." : "Sign in"}
              </button>
            </div>

            {error && (
              <div className="px-4 pb-4 text-sm font-semibold text-red-600">
                {error}
              </div>
            )}

            <div className="px-4 pb-4 text-xs text-black/70">
              Account information remains hidden until you successfully sign in.
            </div>
          </div>
        </div>
      )}

      {!authed && !open && (
        <div className="mx-auto max-w-6xl px-4 pb-3">
          <div className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-black">
            <span className="font-semibold">Login required</span>{" "}
            <span className="text-black/70">to view account information.</span>
          </div>
        </div>
      )}
    </header>
  );
}