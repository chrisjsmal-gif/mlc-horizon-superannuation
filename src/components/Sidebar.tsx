"use client";

type MenuKey =
  | "home"
  | "account"
  | "personal"
  | "beneficiaries"
  | "statements"
  | "reports";

export default function Sidebar({
  active,
  onSelect,
}: {
  active: MenuKey;
  onSelect: (k: MenuKey) => void;
}) {
  const items: { key: MenuKey; label: string }[] = [
    { key: "account", label: "Account Details" },
    { key: "personal", label: "Personal Details" },
    { key: "beneficiaries", label: "Beneficiaries" },
    { key: "statements", label: "Statements" },
    { key: "reports", label: "Investment Reports" },
  ];

  return (
    <aside className="w-full rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
      <div className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-black/60">
        Menu
      </div>
      <nav className="space-y-2">
        {items.map((it) => {
          const isActive = active === it.key;
          return (
            <button
              key={it.key}
              onClick={() => onSelect(it.key)}
              className={[
                "w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition",
                isActive
                  ? "bg-black text-white"
                  : "bg-gradient-to-r from-yellow-50 to-orange-50 text-black hover:from-yellow-100 hover:to-orange-100",
              ].join(" ")}
            >
              {it.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-4 rounded-xl border border-black/10 bg-white px-3 py-3 text-xs text-black/70">
        Colors: <span className="font-semibold text-black">orange</span>,{" "}
        <span className="font-semibold text-black">yellow</span>,{" "}
        <span className="font-semibold text-black">black</span>,{" "}
        <span className="font-semibold text-black">white</span>.
      </div>
    </aside>
  );
}
