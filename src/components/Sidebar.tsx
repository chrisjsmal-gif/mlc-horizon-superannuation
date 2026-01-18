"use client";

const menuItems = [
  "Account Details",
  "Personal Details",
  "Beneficiaries",
  "Statements",
  "Investment Reports",
];

export default function Sidebar({
  onSelect,
}: {
  onSelect: (item: string) => void;
}) {
  return (
    <aside className="w-64 border-r min-h-screen p-4 bg-gray-50">
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className="text-left px-4 py-2 rounded hover:bg-[var(--mlc-yellow)]"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}