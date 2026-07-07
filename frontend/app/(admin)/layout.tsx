import { Sidebar } from "@/components/admin/Sidebar";

/**
 * PENTING (belum diimplementasikan): layout ini belum dilindungi
 * middleware/auth guard. Siapa pun yang tahu URL /dashboard bisa
 * mengaksesnya. Lihat README.md bagian "Roadmap" — ini prioritas
 * keamanan #1 sebelum route group ini di-deploy ke publik.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-cream dark:bg-ink">
      <Sidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
