import { CartView } from "@/components/customer/CartView";

export const metadata = {
  title: "Keranjang — Senada",
};

export default function CartPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <CartView />
    </main>
  );
}
