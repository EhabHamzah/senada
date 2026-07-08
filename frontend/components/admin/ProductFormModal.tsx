"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";
import { CoffeeProduct, ROAST_LABEL } from "@/lib/types";
import { ROAST_LEVELS } from "@/lib/validation/coffeeProduct";
import {
  coffeeProductFormSchema,
  coffeeProductToFormFields,
  emptyProductFormFields,
  type CoffeeProductFormFields,
} from "@/lib/validation/coffeeProduct";
import { createProductAction, updateProductAction } from "@/lib/db/actions";

interface ProductFormModalProps {
  /** null = mode create, ada isinya = mode edit */
  product: CoffeeProduct | null;
  isOpen: boolean;
  onClose: () => void;
  /** Dipanggil setelah Server Action sukses -- parent yang urus
   *  refresh data (router.refresh()) dan nutup modal. */
  onSuccess: () => void;
}

type FieldErrors = Partial<Record<keyof CoffeeProductFormFields, string>>;

/**
 * Pakai elemen native <dialog> (bukan <div> + ARIA manual) — browser
 * modern sudah handle focus-trap dan Escape-to-close secara built-in.
 * Ini menghilangkan seluruh kelas bug aksesibilitas yang biasa muncul
 * dari hand-rolled modal (focus bocor keluar, Escape tidak jalan, dst).
 */
export function ProductFormModal({
  product,
  isOpen,
  onClose,
  onSuccess,
}: ProductFormModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [fields, setFields] = useState<CoffeeProductFormFields>(
    emptyProductFormFields
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isEditMode = product !== null;

  // Pola "adjust state during render" (didokumentasikan resmi oleh React
  // sebagai alternatif useEffect untuk reset state saat prop berubah) —
  // BUKAN di useEffect, supaya tidak memicu render ganda
  // (react-hooks/set-state-in-effect, sama seperti bug yang pernah
  // ditemukan di ThemeProvider).
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setFields(
        product ? coffeeProductToFormFields(product) : emptyProductFormFields
      );
      setErrors({});
      setSubmitError(null);
    }
  }

  // Sinkronisasi <dialog> native (showModal/close) TETAP pakai
  // useEffect — ini genuine side effect ke sistem eksternal (DOM
  // <dialog> API), bukan derivasi state React, jadi memang tempatnya
  // di sini (beda kasus dari reset field di atas).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function updateField<K extends keyof CoffeeProductFormFields>(
    key: K,
    value: CoffeeProductFormFields[K]
  ) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = coffeeProductFormSchema.safeParse(fields);

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof CoffeeProductFormFields | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      if (isEditMode && product) {
        await updateProductAction(product.id, result.data);
      } else {
        await createProductAction(result.data);
      }
      onSuccess();
    } catch (error) {
      // Kemungkinan besar penyebab: slug bentrok (kolom unique di DB)
      // atau koneksi database gagal -- keduanya ditampilkan sebagai
      // pesan generik di sini, detail teknisnya cukup di console.
      console.error("Gagal menyimpan produk:", error);
      setSubmitError(
        "Gagal menyimpan produk. Kemungkinan slug sudah dipakai produk lain, atau ada masalah koneksi ke database."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // Klik di area backdrop (native <dialog>::backdrop) menutup modal.
  // Trik: backdrop click bubbles ke <dialog> itu sendiri sebagai target,
  // beda dari klik di konten form yang target-nya elemen anak.
  function handleBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      onCancel={(e) => {
        // onCancel dipicu saat user tekan Escape — biarkan <dialog>
        // native yang menutup, cukup sinkronkan state parent.
        e.preventDefault();
        onClose();
      }}
      className="m-auto w-full max-w-lg rounded-2xl border border-copper/15 bg-cream p-0 backdrop:bg-ink/60 dark:bg-ink"
    >
      <form onSubmit={handleSubmit} className="flex max-h-[85vh] flex-col">
        <div className="flex items-center justify-between border-b border-copper/10 px-6 py-4">
          <h2 className="font-display text-xl">
            {isEditMode ? "Edit Produk" : "Tambah Produk"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="rounded-lg p-1.5 text-ink/50 hover:bg-copper/10 dark:text-cream/50"
          >
            <AppIcon icon={ICONS.x} width={18} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          <Field label="Nama Produk" error={errors.name}>
            <input
              value={fields.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="input-base"
              placeholder="Gayo Honey"
            />
          </Field>

          <Field
            label="Slug (untuk URL)"
            error={errors.slug}
            hint="Huruf kecil, angka, tanda hubung saja"
          >
            <input
              value={fields.slug}
              onChange={(e) => updateField("slug", e.target.value)}
              className="input-base"
              placeholder="gayo-honey"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Negara" error={errors.originCountry}>
              <input
                value={fields.originCountry}
                onChange={(e) => updateField("originCountry", e.target.value)}
                className="input-base"
              />
            </Field>
            <Field label="Daerah/Region" error={errors.originRegion}>
              <input
                value={fields.originRegion}
                onChange={(e) => updateField("originRegion", e.target.value)}
                className="input-base"
                placeholder="Aceh Tengah"
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Nama Kebun (opsional)" error={errors.originFarm}>
              <input
                value={fields.originFarm}
                onChange={(e) => updateField("originFarm", e.target.value)}
                className="input-base"
              />
            </Field>
            <Field label="Ketinggian (mdpl)" error={errors.altitudeMeters}>
              <input
                type="number"
                value={fields.altitudeMeters}
                onChange={(e) => updateField("altitudeMeters", e.target.value)}
                className="input-base"
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Roast Level" error={errors.roastLevel}>
              <select
                value={fields.roastLevel}
                onChange={(e) =>
                  updateField(
                    "roastLevel",
                    e.target.value as CoffeeProductFormFields["roastLevel"]
                  )
                }
                className="input-base"
              >
                {ROAST_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {ROAST_LABEL[level]}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Proses" error={errors.processMethod}>
              <input
                value={fields.processMethod}
                onChange={(e) => updateField("processMethod", e.target.value)}
                className="input-base"
                placeholder="Honey / Natural / Washed"
              />
            </Field>
          </div>

          <Field
            label="Tasting Notes"
            error={errors.tastingNotesRaw}
            hint="Pisahkan dengan koma"
          >
            <input
              value={fields.tastingNotesRaw}
              onChange={(e) => updateField("tastingNotesRaw", e.target.value)}
              className="input-base"
              placeholder="Brown sugar, Stone fruit, Herbal finish"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Harga per Bag (Rp)" error={errors.pricePerBagIdr}>
              <input
                type="number"
                value={fields.pricePerBagIdr}
                onChange={(e) => updateField("pricePerBagIdr", e.target.value)}
                className="input-base"
              />
            </Field>
            <Field label="Stok" error={errors.stock}>
              <input
                type="number"
                value={fields.stock}
                onChange={(e) => updateField("stock", e.target.value)}
                className="input-base"
              />
            </Field>
          </div>

          <Field label="URL Gambar" error={errors.imageUrl}>
            <input
              value={fields.imageUrl}
              onChange={(e) => updateField("imageUrl", e.target.value)}
              className="input-base"
              placeholder="/coffee/gayo-honey.svg"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Rating (0-5, opsional)"
              error={errors.rating}
              hint="Kosongkan kalau belum ada ulasan"
            >
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={fields.rating}
                onChange={(e) => updateField("rating", e.target.value)}
                className="input-base"
                placeholder="4.5"
              />
            </Field>
            <Field label="Jumlah Ulasan (opsional)" error={errors.reviewCount}>
              <input
                type="number"
                min="0"
                value={fields.reviewCount}
                onChange={(e) => updateField("reviewCount", e.target.value)}
                className="input-base"
                placeholder="128"
              />
            </Field>
          </div>

          <label className="flex items-center gap-2 font-body text-sm">
            <input
              type="checkbox"
              checked={fields.isFeatured}
              onChange={(e) => updateField("isFeatured", e.target.checked)}
              className="h-4 w-4 rounded border-copper/40 accent-copper"
            />
            Tampilkan di landing page (featured)
          </label>
        </div>

        <div className="flex flex-col gap-3 border-t border-copper/10 px-6 py-4">
          {submitError && (
            <p role="alert" className="font-body text-xs text-red-500">
              {submitError}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-full px-5 py-2.5 font-body text-sm text-ink/60 hover:bg-copper/5 disabled:opacity-50 dark:text-cream/60"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-copper px-6 py-2.5 font-body text-sm font-medium text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Menyimpan..."
                : isEditMode
                  ? "Simpan Perubahan"
                  : "Tambah Produk"}
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block font-body text-sm text-ink/70 dark:text-cream/70">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p className="mt-1 font-body text-xs text-ink/40 dark:text-cream/40">
          {hint}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-1 font-body text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
