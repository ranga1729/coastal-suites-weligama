"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NavItems } from "@/data/data";
import logo from "@/public/logo/logo.jpeg";
import NavItem from "./nav-item";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const HERO_HEADER_ROUTES = new Set(["/"]);

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hasHeroBehindHeader = HERO_HEADER_ROUTES.has(pathname);
  const solid = !hasHeroBehindHeader || scrolled || hovered;

  return (
    <header
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,color] duration-300 ease-out",
        solid
          ? "border-b border-(--border-hairline) bg-[rgba(252,251,247,0.88)] text-(--text-primary) shadow-[0_1px_0_rgba(24,23,21,0.03)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent text-[#FCFBF7]",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Coastal Suites home">
          <span
            className={cn(
              "relative block size-11 overflow-hidden rounded-full border transition-colors duration-300",
              solid ? "border-(--border-hairline)" : "border-white/30",
            )}
          >
            <Image
              src={logo}
              alt="Coastal Suites Weligama logo"
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="hidden sm:block">
            <span
              className={cn(
                "block font-sans text-lg leading-none tracking-tight transition-colors duration-300",
                solid ? "text-(--text-primary)" : "text-[#FCFBF7]",
              )}
            >
              Coastal Suites
            </span>
            <span
              className={cn(
                "mt-1 block font-mono font-semibold text-[10px] uppercase tracking-[0.18em] transition-colors duration-300",
                solid ? "text-(--text-muted)" : "text-[#FCFBF7]/75",
              )}
            >
              Weligama
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NavItems.map((item) => (
            <NavItem
              key={item.key}
              href={item.href}
              label={item.label}
              className={cn(
                solid
                  ? "text-(--text-secondary) hover:text-(--text-primary)"
                  : "text-[#FCFBF7]/85 hover:text-[#FCFBF7]",
              )}
            />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className={cn(
              "hidden min-h-11 rounded-full px-5 font-medium transition-colors duration-300 md:inline-flex",
              "bg-(--accent-primary) text-(--text-primary) hover:bg-(--accent-hover)",
              "focus-visible:ring-(--accent-primary)/40",
            )}
          >
            <Link href="/calendar">Check Availability</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "md:hidden size-11 rounded-full transition-colors duration-300",
                  solid
                    ? "text-(--text-primary) hover:bg-(--bg-subtle)"
                    : "text-[#FCFBF7] hover:bg-white/10 hover:text-[#FCFBF7]",
                )}
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(20rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] border-l border-(--border-hairline) bg-(--bg-canvas) px-0 text-(--text-primary) data-[side=right]:w-[min(20rem,calc(100vw-2rem))]"
            >
              <SheetHeader className="border-b border-(--border-hairline) px-6 pb-5 pt-5 pr-16">
                <SheetTitle className="font-serif text-2xl font-medium tracking-tight text-(--text-primary)">
                  Coastal Suites
                </SheetTitle>
                <SheetDescription className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--text-muted)">
                  Weligama, Sri Lanka
                </SheetDescription>
              </SheetHeader>

              <nav className="flex flex-col px-6 py-6" aria-label="Mobile">
                {NavItems.map((item) => (
                  <SheetClose asChild key={item.key}>
                    <NavItem
                      href={item.href}
                      label={item.label}
                      className="border-b border-(--border-hairline) py-4 text-base text-(--text-primary) hover:text-(--accent-botanical)"
                    />
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto px-6 pb-8">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="min-h-11 w-full rounded-full bg-(--accent-primary) px-6 py-3 text-(--text-primary) hover:bg-(--accent-hover)"
                  >
                    <Link href="/calendar">Check Availability</Link>
                  </Button>
                </SheetClose>
                {/* <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-(--text-muted)">
                  500m from Weligama Beach
                </p> */}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
