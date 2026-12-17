"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin", label: "Approvals & access" },
  { href: "/admin/leaderboard", label: "Leaderboard" },
];

/** Tab links shared by the admin pages. */
export default function AdminNav() {
  const pathname = usePathname();
  return (
    <nav className="mb-6 flex gap-2 border-b border-border">
      {TABS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
            pathname === href
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
