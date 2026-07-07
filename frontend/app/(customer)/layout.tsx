import { TopBar } from "@/components/customer/landing/TopBar";
import { Navbar } from "@/components/customer/Navbar";
import { Footer } from "@/components/customer/Footer";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
