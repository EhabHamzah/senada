"use client";

import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: "left" | "right";
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  accentColor?: string;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
  /** Dipanggil setiap kali item menu di-klik, dipakai untuk auto-close di Navbar */
  onItemClick?: () => void;
}

export interface StaggeredMenuHandle {
  open: () => void;
  close: () => void;
  toggle: () => void;
  isOpen: () => boolean;
}

/**
 * Versi controlled dari StaggeredMenu React Bits.
 * Beda dari source asli:
 * - TIDAK render <header> bawaan (logo + toggle button) — dikontrol dari luar
 *   lewat ref, karena Navbar Senada sudah punya logo & tombol sendiri.
 * - isFixed selalu true (overlay full-screen), karena hanya dipakai untuk
 *   mobile/tablet nav.
 * - Warna default disesuaikan tema Senada (ink -> copper).
 */
export const StaggeredMenu = forwardRef<StaggeredMenuHandle, StaggeredMenuProps>(
  (
    {
      position = "right",
      colors = ["#2b1c14", "#c17a4f"],
      items = [],
      socialItems = [],
      displaySocials = true,
      displayItemNumbering = true,
      className,
      accentColor = "#c17a4f",
      closeOnClickAway = true,
      onMenuOpen,
      onMenuClose,
      onItemClick,
    }: StaggeredMenuProps,
    ref
  ) => {
    const [open, setOpen] = useState(false);
    const openRef = useRef(false);

    const panelRef = useRef<HTMLDivElement | null>(null);
    const preLayersRef = useRef<HTMLDivElement | null>(null);
    const preLayerElsRef = useRef<HTMLElement[]>([]);

    const openTlRef = useRef<gsap.core.Timeline | null>(null);
    const closeTweenRef = useRef<gsap.core.Tween | null>(null);
    const itemEntranceTweenRef = useRef<gsap.core.Tween | null>(null);

    const busyRef = useRef(false);

    useLayoutEffect(() => {
      const ctx = gsap.context(() => {
        const panel = panelRef.current;
        const preContainer = preLayersRef.current;
        if (!panel) return;

        let preLayers: HTMLElement[] = [];
        if (preContainer) {
          preLayers = Array.from(
            preContainer.querySelectorAll(".sm-prelayer")
          ) as HTMLElement[];
        }
        preLayerElsRef.current = preLayers;

        const offscreen = position === "left" ? -100 : 100;
        gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
        if (preContainer) {
          gsap.set(preContainer, { xPercent: 0, opacity: 1 });
        }
      });
      return () => ctx.revert();
    }, [position]);

    const buildOpenTimeline = useCallback(() => {
      const panel = panelRef.current;
      const layers = preLayerElsRef.current;
      if (!panel) return null;

      openTlRef.current?.kill();
      if (closeTweenRef.current) {
        closeTweenRef.current.kill();
        closeTweenRef.current = null;
      }
      itemEntranceTweenRef.current?.kill();

      const itemEls = Array.from(
        panel.querySelectorAll(".sm-panel-itemLabel")
      ) as HTMLElement[];
      const numberEls = Array.from(
        panel.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item")
      ) as HTMLElement[];
      const socialTitle = panel.querySelector(
        ".sm-socials-title"
      ) as HTMLElement | null;
      const socialLinks = Array.from(
        panel.querySelectorAll(".sm-socials-link")
      ) as HTMLElement[];

      const offscreen = position === "left" ? -100 : 100;
      const layerStates = layers.map((el) => ({ el, start: offscreen }));
      const panelStart = offscreen;

      if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
      if (numberEls.length)
        gsap.set(numberEls, { ["--sm-num-opacity" as any]: 0 });
      if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
      if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

      const tl = gsap.timeline({ paused: true });

      layerStates.forEach((ls, i) => {
        tl.fromTo(
          ls.el,
          { xPercent: ls.start },
          { xPercent: 0, duration: 0.5, ease: "power4.out" },
          i * 0.07
        );
      });

      const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
      const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
      const panelDuration = 0.65;

      tl.fromTo(
        panel,
        { xPercent: panelStart },
        { xPercent: 0, duration: panelDuration, ease: "power4.out" },
        panelInsertTime
      );

      if (itemEls.length) {
        const itemsStart = panelInsertTime + panelDuration * 0.15;
        tl.to(
          itemEls,
          {
            yPercent: 0,
            rotate: 0,
            duration: 1,
            ease: "power4.out",
            stagger: { each: 0.1, from: "start" },
          },
          itemsStart
        );
        if (numberEls.length) {
          tl.to(
            numberEls,
            {
              duration: 0.6,
              ease: "power2.out",
              ["--sm-num-opacity" as any]: 1,
              stagger: { each: 0.08, from: "start" },
            },
            itemsStart + 0.1
          );
        }
      }

      if (socialTitle || socialLinks.length) {
        const socialsStart = panelInsertTime + panelDuration * 0.4;
        if (socialTitle)
          tl.to(
            socialTitle,
            { opacity: 1, duration: 0.5, ease: "power2.out" },
            socialsStart
          );
        if (socialLinks.length) {
          tl.to(
            socialLinks,
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              stagger: { each: 0.08, from: "start" },
              onComplete: () => {
                gsap.set(socialLinks, { clearProps: "opacity" });
              },
            },
            socialsStart + 0.04
          );
        }
      }

      openTlRef.current = tl;
      return tl;
    }, [position]);

    const playOpen = useCallback(() => {
      if (busyRef.current) return;
      busyRef.current = true;
      const tl = buildOpenTimeline();
      if (tl) {
        tl.eventCallback("onComplete", () => {
          busyRef.current = false;
        });
        tl.play(0);
      } else {
        busyRef.current = false;
      }
    }, [buildOpenTimeline]);

    const playClose = useCallback(() => {
      openTlRef.current?.kill();
      openTlRef.current = null;
      itemEntranceTweenRef.current?.kill();

      const panel = panelRef.current;
      const layers = preLayerElsRef.current;
      if (!panel) return;

      const all: HTMLElement[] = [...layers, panel];
      closeTweenRef.current?.kill();

      const offscreen = position === "left" ? -100 : 100;

      closeTweenRef.current = gsap.to(all, {
        xPercent: offscreen,
        duration: 0.32,
        ease: "power3.in",
        overwrite: "auto",
        onComplete: () => {
          const itemEls = Array.from(
            panel.querySelectorAll(".sm-panel-itemLabel")
          ) as HTMLElement[];
          if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });

          const numberEls = Array.from(
            panel.querySelectorAll(
              ".sm-panel-list[data-numbering] .sm-panel-item"
            )
          ) as HTMLElement[];
          if (numberEls.length)
            gsap.set(numberEls, { ["--sm-num-opacity" as any]: 0 });

          const socialTitle = panel.querySelector(
            ".sm-socials-title"
          ) as HTMLElement | null;
          const socialLinks = Array.from(
            panel.querySelectorAll(".sm-socials-link")
          ) as HTMLElement[];
          if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
          if (socialLinks.length)
            gsap.set(socialLinks, { y: 25, opacity: 0 });

          busyRef.current = false;
        },
      });
    }, [position]);

    const doOpen = useCallback(() => {
      if (openRef.current) return;
      openRef.current = true;
      setOpen(true);
      onMenuOpen?.();
      playOpen();
    }, [playOpen, onMenuOpen]);

    const doClose = useCallback(() => {
      if (!openRef.current) return;
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
    }, [playClose, onMenuClose]);

    const doToggle = useCallback(() => {
      if (openRef.current) doClose();
      else doOpen();
    }, [doOpen, doClose]);

    useImperativeHandle(
      ref,
      () => ({
        open: doOpen,
        close: doClose,
        toggle: doToggle,
        isOpen: () => openRef.current,
      }),
      [doOpen, doClose, doToggle]
    );

    React.useEffect(() => {
      if (!closeOnClickAway || !open) return;

      const handleClickOutside = (event: MouseEvent) => {
        if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
          doClose();
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [closeOnClickAway, open, doClose]);

    const handleItemClick = useCallback(() => {
      doClose();
      onItemClick?.();
    }, [doClose, onItemClick]);

    return (
      <div
        className={`sm-scope z-40 ${
          open ? "" : "pointer-events-none"
        } fixed inset-0`}
        aria-hidden={!open}
      >
        <div
          className={
            (className ? className + " " : "") +
            "staggered-menu-wrapper pointer-events-none relative h-full w-full z-40"
          }
          style={
            accentColor
              ? ({ ["--sm-accent" as any]: accentColor } as React.CSSProperties)
              : undefined
          }
          data-position={position}
          data-open={open || undefined}
        >
          <div
            ref={preLayersRef}
            className="sm-prelayers absolute top-0 right-0 bottom-0 pointer-events-none z-[5]"
            aria-hidden="true"
          >
            {(() => {
              const raw = colors && colors.length ? colors.slice(0, 4) : ["#2b1c14", "#c17a4f"];
              const arr = [...raw];
              if (arr.length >= 3) {
                const mid = Math.floor(arr.length / 2);
                arr.splice(mid, 1);
              }
              return arr.map((c, i) => (
                <div
                  key={i}
                  className="sm-prelayer absolute top-0 right-0 h-full w-full translate-x-0"
                  style={{ background: c }}
                />
              ));
            })()}
          </div>

          <aside
            id="staggered-menu-panel"
            ref={panelRef}
            className="staggered-menu-panel absolute top-0 right-0 h-full bg-cream text-ink flex flex-col p-[6em_2em_2em_2em] overflow-y-auto z-10 backdrop-blur-[12px] pointer-events-auto"
            style={{ WebkitBackdropFilter: "blur(12px)" }}
            aria-hidden={!open}
          >
            <div className="sm-panel-inner flex-1 flex flex-col gap-5">
              <ul
                className="sm-panel-list list-none m-0 p-0 flex flex-col gap-2"
                role="list"
                data-numbering={displayItemNumbering || undefined}
              >
                {items.map((it, idx) => (
                  <li
                    className="sm-panel-itemWrap relative overflow-hidden leading-none"
                    key={it.label + idx}
                  >
                    <a
                      className="sm-panel-item relative font-display text-3xl sm:text-4xl cursor-pointer leading-none tracking-tight uppercase transition-colors duration-150 ease-linear inline-block no-underline pr-[1.4em]"
                      href={it.link}
                      aria-label={it.ariaLabel}
                      data-index={idx + 1}
                      onClick={handleItemClick}
                    >
                      <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">
                        {it.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {displaySocials && socialItems.length > 0 && (
                <div
                  className="sm-socials mt-auto pt-8 flex flex-col gap-3"
                  aria-label="Social links"
                >
                  <h3 className="sm-socials-title m-0 font-body text-sm font-medium [color:var(--sm-accent)]">
                    Ikuti Kami
                  </h3>
                  <ul
                    className="sm-socials-list list-none m-0 p-0 flex flex-row items-center gap-4 flex-wrap"
                    role="list"
                  >
                    {socialItems.map((s, i) => (
                      <li key={s.label + i} className="sm-socials-item">
                        <a
                          href={s.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sm-socials-link font-body text-sm font-medium text-ink no-underline relative inline-block py-[2px] transition-[color,opacity] duration-300 ease-linear"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>

        <style>{`
.sm-scope .staggered-menu-wrapper { position: relative; width: 100%; height: 100%; z-index: 40; pointer-events: none; }
.sm-scope .sm-panel-itemWrap { position: relative; overflow: hidden; line-height: 1; }
.sm-scope .staggered-menu-panel { position: absolute; top: 0; right: 0; width: clamp(280px, 80vw, 420px); height: 100%; background: var(--color-cream, #fdf8f3); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); display: flex; flex-direction: column; padding: 6em 2em 2em 2em; overflow-y: auto; z-index: 10; }
.sm-scope [data-position='left'] .staggered-menu-panel { right: auto; left: 0; }
.sm-scope .sm-prelayers { position: absolute; top: 0; right: 0; bottom: 0; width: clamp(280px, 80vw, 420px); pointer-events: none; z-index: 5; }
.sm-scope [data-position='left'] .sm-prelayers { right: auto; left: 0; }
.sm-scope .sm-prelayer { position: absolute; top: 0; right: 0; height: 100%; width: 100%; transform: translateX(0); }
.sm-scope .sm-panel-inner { flex: 1; display: flex; flex-direction: column; gap: 1.25rem; }
.sm-scope .sm-socials-list .sm-socials-link { opacity: 1; transition: opacity 0.3s ease; }
.sm-scope .sm-socials-list:hover .sm-socials-link:not(:hover) { opacity: 0.5; }
.sm-scope .sm-socials-link:hover { color: var(--sm-accent, #c17a4f); }
.sm-scope .sm-panel-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.sm-scope .sm-panel-itemLabel { display: inline-block; will-change: transform; transform-origin: 50% 100%; }
.sm-scope .sm-panel-item:hover { color: var(--sm-accent, #c17a4f); }
.sm-scope .sm-panel-list[data-numbering] { counter-reset: smItem; }
.sm-scope .sm-panel-list[data-numbering] .sm-panel-item::after { counter-increment: smItem; content: counter(smItem, decimal-leading-zero); position: absolute; top: 0.15em; right: 1.6em; font-size: 14px; font-weight: 400; color: var(--sm-accent, #c17a4f); letter-spacing: 0; pointer-events: none; user-select: none; opacity: var(--sm-num-opacity, 0); }
@media (max-width: 480px) { .sm-scope .staggered-menu-panel, .sm-scope .sm-prelayers { width: 100vw; } }
        `}</style>
      </div>
    );
  }
);

StaggeredMenu.displayName = "StaggeredMenu";

export default StaggeredMenu;