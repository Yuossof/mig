import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/dal";
import { Sidebar } from "./components/sidebar";

export const metadata: Metadata = {
  title: "Dashboard | MIG Admin",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar />
      <div className="ml-60">
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8">
          <div />
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 uppercase tracking-widest">{user.role}</span>
            <span className="text-sm text-gray-300">{user.name}</span>
          </div>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
