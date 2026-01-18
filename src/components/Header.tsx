"use client";

import Image from "next/image";

export default function Header({
  loggedIn,
  onLogout,
}: {
  loggedIn: boolean;
  onLogout: () => void;
}) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b">
      <div className="flex items-center gap-3">
        <Image
          src="/assets/logo.jpg"
          alt="MLC Logo"
          width={48}
          height={48}
          className="object-contain"
        />
        <h1 className="text-2xl font-bold">
          MLC Horizon Superannuation
        </h1>
      </div>

      {loggedIn && (
        <button
          onClick={onLogout}
          className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Logout
        </button>
      )}
    </header>
  );
}