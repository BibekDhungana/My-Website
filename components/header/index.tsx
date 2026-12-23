"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Plane, X } from "lucide-react";
import { profile } from "@/assets/data/data";
import HashLink from "@/components/hash-link";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${progress * 100}%`;
        progressRef.current.style.opacity = progress > 0.005 ? "1" : "0";
      }
      const passed = sections.filter(({ id }) => {
        const element = document.getElementById(id);
        return (
          element &&
          element.getBoundingClientRect().top <= window.innerHeight * 0.4
        );
      });
      // The last section may be too short to reach the threshold.
      const atBottom = max > 0 && window.scrollY >= max - 2;
      setActiveSection(
        pathname !== "/"
          ? ""
          : atBottom
            ? "contact"
            : (passed.at(-1)?.id ?? "")
      );
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  const links = [
    ...sections.map(({ id, label }) => ({
      href: `/#${id}`,
      label,
      current: activeSection === id ? ("location" as const) : undefined,
    })),
    {
      href: "/research",
      label: "Research Work",
      current: pathname === "/research" ? ("page" as const) : undefined,
    },
  ];

  const navLinks = links.map(({ href, label, current }) => (
    <HashLink
      key={href}
      href={href}
      aria-current={current}
      onClick={() => menuRef.current?.close()}
      className="text-muted transition-colors hover:text-accent aria-[current]:text-accent"
    >
      {label}
    </HashLink>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md print:hidden">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Plane className="h-5 w-5 text-accent" aria-hidden />
          {profile.name}
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-6 text-sm font-medium lg:flex"
        >
          {navLinks}
          <Link href="/cv" className="btn !px-4 !py-1.5 !text-sm">
            Résumé
          </Link>
        </nav>

        <button
          type="button"
          className="btn !p-2 lg:!hidden"
          onClick={() => menuRef.current?.showModal()}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-72 max-w-[85vw] border-l border-line bg-surface p-6 text-fg"
        onClick={(event) => {
          if (event.target === menuRef.current) menuRef.current?.close();
        }}
      >
        <div className="flex justify-end">
          <button
            type="button"
            className="btn !p-2"
            onClick={() => menuRef.current?.close()}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <nav aria-label="Main" className="mt-6 flex flex-col gap-5 text-lg">
          {navLinks}
          <Link
            href="/cv"
            className="btn btn-primary"
            onClick={() => menuRef.current?.close()}
          >
            Résumé
          </Link>
        </nav>
      </dialog>

      {/* Scroll progress drawn as a flight path. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px overflow-x-clip"
      >
        <div
          ref={progressRef}
          className="relative h-px w-0 bg-gradient-to-r from-transparent to-accent opacity-0"
        >
          <Plane className="absolute top-1/2 right-0 h-3.5 w-3.5 translate-x-1/2 -translate-y-1/2 rotate-45 fill-accent text-accent" />
        </div>
      </div>
    </header>
  );
};

export default Header;
