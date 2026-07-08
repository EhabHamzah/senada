"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";

interface NavDropdownItem {
  href: string;
  label: string;
}

interface NavDropdownProps {
  label: string;
  items: NavDropdownItem[];
}

/**
 * Dropdown click-to-toggle (bukan hover-only) — lebih ramah di
 * touch/tablet daripada hover-only, dan nutup otomatis kalau klik di
 * luar area dropdown (lihat useEffect click-outside di bawah).
 */
export function NavDropdown({ label, items }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex items-center gap-1 whitespace-nowrap font-body text-xs font-semibold uppercase tracking-wide text-cream transition-colors hover:text-copper"
      >
        {label}
        <AppIcon
          icon={ICONS.chevronDown}
          width={14}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-3 w-48 rounded-xl border border-copper/15 bg-ink py-2 shadow-xl">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 font-body text-xs normal-case tracking-normal text-cream/80 transition-colors hover:bg-copper/10 hover:text-copper"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
