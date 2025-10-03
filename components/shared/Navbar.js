"use client";

import { useState, useEffect } from "react";
import { useReducedMotion, motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const mainLinks = [
    { href: "/practice", label: "Practice" },
    { href: "/daily-target", label: "Daily Target" },
    { href: "/real-test", label: "Mock Test" },
    { href: "/progress", label: "Progress" },
    { href: "/ai-assistant", label: "AI Assistant" },
  ];

  const exploreLinks = [
    { href: "/resources", label: "Resources" },
    { href: "/clat-updates", label: "Updates" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/forum", label: "Forum" },
    { href: "/study-groups", label: "Study Groups" },
    { href: "/doubts", label: "Doubts" },
    { href: "/flashcards", label: "Flashcards" },
    { href: "/achievements", label: "Achievements" },
  ];

  const isActive = (href) => pathname === href;

  // Prevent layout thrashing by throttling resize events or toggles if needed (skip here for brevity)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/70">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <span className="hidden sm:block font-bold text-xl">
            CLAT<span className="text-primary">Prep</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1" style={{ willChange: "transform, opacity" }}>
          {mainLinks.map((link) => (
            <Link key={link.href} href={link.href} passHref>
              <Button
                as="a"
                variant={isActive(link.href) ? "default" : "ghost"}
                className={isActive(link.href) ? "bg-primary text-white" : ""}
                tabIndex={0}
              >
                {link.label}
              </Button>
            </Link>
          ))}

          {/* Explore Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="ml-2">
                Explore More <span aria-hidden="true" style={{ transform: "translateY(2px)" }}>▾</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52" forceMount>
              <DropdownMenuLabel>More Pages</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {exploreLinks.map((link) => (
                <DropdownMenuItem asChild key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {session ? (
            <>
              {/* User menu omitted for brevity */}

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  style={{ willChange: "transform" }}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </>
          ) : (
            <>
              {/* Login / Register buttons */}
            </>
          )}
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3 }}
            className="lg:hidden border-t bg-background"
          >
            <div className="container mx-auto px-4 py-4 space-y-2" style={{ willChange: "transform" }}>
              {mainLinks.concat(exploreLinks).map((link) => (
                <Link key={link.href} href={link.href} passHref>
                  <Button
                    as="a"
                    variant={isActive(link.href) ? "default" : "ghost"}
                    className={isActive(link.href) ? "bg-primary text-white" : ""}
                    onClick={() => setMobileMenuOpen(false)}
                    tabIndex={0}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
              {/* Logout / Login buttons */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
