import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";

const SOCIAL_LINKS = [
  { icon: ICONS.instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: ICONS.facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: ICONS.twitter, href: "https://twitter.com", label: "Twitter" },
];

export function TopBar() {
  return (
    <div className="hidden border-b border-copper/10 bg-ink text-cream sm:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 font-body text-xs">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <AppIcon icon={ICONS.clock} width={13} className="text-copper" />
            Setiap hari: 08.00 – 21.00
          </span>
          <span className="flex items-center gap-1.5">
            <AppIcon icon={ICONS.mapPin} width={13} className="text-copper" />
            Banjarbaru, Kalimantan Selatan
          </span>
        </div>
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-cream/60 hover:text-copper"
            >
              <AppIcon icon={icon} width={13} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
