export type RoastLevel = "light" | "medium" | "medium-dark" | "dark";

export interface CoffeeOrigin {
  country: string;
  region: string;
  farm?: string;
  altitudeMeters: number;
}

export interface CoffeeFact {
  label: string;
  value: string;
}

export interface CoffeeProduct {
  id: string;
  slug: string;
  name: string;
  origin: CoffeeOrigin;
  roastLevel: RoastLevel;
  tastingNotes: string[];
  processMethod: string; // e.g. "Washed", "Natural", "Honey"
  pricePerBagIdr: number;
  stock: number;
  imageUrl: string;
  isFeatured: boolean;
  /**
   * 4 field di bawah ini OPSIONAL dengan sengaja — form admin
   * (components/admin/ProductFormModal.tsx) belum punya input untuk
   * ini, jadi produk yang dibuat/diedit lewat dashboard admin akan
   * kosong di field-field ini. Kalau mau admin bisa isi juga, form
   * modal-nya perlu ditambah field baru dulu — belum dikerjakan,
   * lihat roadmap di frontend/README.md.
   */
  netWeightGrams?: number;
  /** Komposisi kemasan, mis. "100% Kopi Arabika Washed Process". */
  composition?: string;
  /** Skor cupping SCA (0-100), standar industri specialty coffee. */
  cupScore?: number;
  /** Grading mutu, mis. "Grade 1 (Specialty)". */
  grade?: string;
  /** Kandungan detail: kafein, kelembapan, keasaman, body, sweetness. */
  facts?: CoffeeFact[];
  /** Rating bintang 1-5 (boleh desimal, mis. 4.5). Admin-managed. */
  rating?: number;
  /** Jumlah ulasan yang mendasari rating di atas. */
  reviewCount?: number;
}

export interface CartItem {
  product: CoffeeProduct;
  quantity: number;
}

export const ROAST_LABEL: Record<RoastLevel, string> = {
  light: "Light Roast",
  medium: "Medium Roast",
  "medium-dark": "Medium-Dark Roast",
  dark: "Dark Roast",
};
