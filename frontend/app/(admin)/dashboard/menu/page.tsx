import { getAllProducts } from "@/lib/db/queries";
import { MenuPageClient } from "./MenuPageClient";

export const metadata = {
  title: "Menu Kopi — Senada Admin",
};

export default async function MenuPage() {
  const products = await getAllProducts();

  return <MenuPageClient products={products} />;
}
