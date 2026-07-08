import { Sidebar } from "@/components/admin/Sidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";

/**
 * Auth guard untuk seluruh route group ini SUDAH aktif -- lihat
 * proxy.ts (matcher "/dashboard/:path*"). Siapa pun tanpa sesi valid
 * otomatis di-redirect ke /login sebelum sampai ke layout ini.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adminUsername = process.env.ADMIN_USERNAME ?? "Admin";

  return (
    <div className="flex min-h-screen bg-cream dark:bg-ink">
      <Sidebar adminUsername={adminUsername} />
      <div className="flex-1">
        <AdminHeader />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
