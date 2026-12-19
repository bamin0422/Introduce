"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@web/lib/utils";

const SECTIONS: { id: string; label: string; desktopOnly?: boolean }[] = [
  { id: "summary", label: "About" },
  { id: "work", label: "Experience" },
  { id: "project", label: "Projects" },
  { id: "skills", label: "Skills", desktopOnly: true },
  { id: "awards", label: "Awards", desktopOnly: true },
];

/** 항상 보이는 상단 메뉴. 현재 보고 있는 섹션만 진하게 표시한다 */
export default function Nav() {
  const pathname = usePathname();
  /** /office 같은 다른 페이지에서는 메인 섹션 링크 앞에 /를 붙여 메인으로 보낸다 */
  const base = pathname === "/" ? "" : "/";
  const onOffice = pathname.startsWith("/office");
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 bg-card transition-shadow",
        scrolled && "shadow-[0_1px_0_hsl(var(--border))]"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Link href={`${base}#home`} className="shrink-0 text-base font-bold tracking-tight text-foreground sm:text-[17px]">
          민대인
        </Link>
        <ul className="flex min-w-0 flex-1 justify-end gap-0 text-[13px] sm:justify-start sm:gap-2 sm:text-[15px]">
          {SECTIONS.map((s) => (
            <li key={s.id} className={cn("shrink-0", s.desktopOnly && "hidden sm:block")}>
              <Link
                href={`${base}#${s.id}`}
                className={cn(
                  "rounded-lg px-1 py-2 transition-colors hover:bg-muted sm:px-2.5",
                  active === s.id ? "font-semibold text-foreground" : "text-muted-foreground"
                )}
              >
                {s.label}
              </Link>
            </li>
          ))}
          <li className="shrink-0">
            <Link
              href="/office"
              aria-current={onOffice ? "page" : undefined}
              className={cn(
                "rounded-lg px-1 py-2 font-semibold text-primary transition-colors hover:bg-muted sm:px-2.5",
                onOffice && "bg-muted"
              )}
            >
              Office
            </Link>
          </li>
        </ul>
        <Link
          href={`${base}#contact`}
          className="hidden shrink-0 rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#2272eb] sm:inline-block"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
