"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, LogOut, Layout } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 border-r border-white/10 bg-[#0a0a0a] flex flex-col z-50">
      <div className="px-5 h-16 flex items-center gap-3 border-b border-white/10">
        <Layout className="w-5 h-5 text-white" />
        <span className="font-black text-sm tracking-[0.2em] uppercase text-white">MIG Admin</span>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        <Link
          href="/dashboard/leads"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
            pathname.startsWith("/dashboard/leads")
              ? "bg-white/10 text-white font-bold"
              : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
          }`}
        >
          <Users className="w-4 h-4" />
          البيانات
        </Link>
      </nav>

      <div className="px-3 pb-4">
        <form action="/api/auth/logout" method="POST">
          <button
            type="submit"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
