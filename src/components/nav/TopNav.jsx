"use client";

/* =========================================================
   TopNav · 상단 메뉴 + 마스트헤드
   ----------------------------------------------------------
   · sticky · 매거진 톤 · 스크롤 시 backdrop 어두워짐
   · 7개 항목 + 마스트헤드 (Lee Kang Geon · An Issue)
   ========================================================= */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "PROJECTS", href: "/projects" },
  { label: "MANIFESTO", href: "/manifesto" },
  { label: "CONTACT", href: "/contact" },
];

export default function TopNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(244, 242, 236, 0.92)" : "rgba(244, 242, 236, 0.6)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: scrolled ? "0.5px solid var(--color-ink)" : "0.5px solid transparent",
        transition: "background 200ms ease, border-color 200ms ease",
      }}
    >
      <div
        style={{
          maxWidth: "var(--content-max)",
          margin: "0 auto",
          padding: "16px 32px",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: "32px",
        }}
      >
        {/* 마스트헤드 (좌) */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontSize: "18px",
            color: "var(--color-ink)",
            textDecoration: "none",
            whiteSpace: "nowrap",
            letterSpacing: "var(--tracking-normal)",
          }}
        >
          Lee Kang Geon · An Issue
        </Link>

        {/* 메뉴 항목 (우) */}
        <ul
          style={{
            display: "flex",
            gap: "24px",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    letterSpacing: "var(--tracking-wider)",
                    color: isActive ? "var(--color-wry-red)" : "var(--color-ash)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                    fontWeight: isActive ? 500 : 400,
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = "var(--color-ink)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = "var(--color-ash)";
                  }}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
