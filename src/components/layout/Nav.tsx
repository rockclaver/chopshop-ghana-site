"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/data/site";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer on navigation. Adjusting state during render
  // (rather than in an effect) avoids an extra render pass — the sanctioned
  // React pattern for resetting state when a prop changes.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-cream/10 bg-espresso-950/80 backdrop-blur-lg"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <Link href="/" aria-label="ChopShop Ghana home">
          <Logo size="sm" />
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {SITE.nav.map((item) => (
            <li key={item.label}>
              <NavLink href={item.href} active={pathname === item.href}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href={SITE.contact.phoneHref} variant="primary" className="!px-6 !py-2.5 !text-xs">
            Order Now
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="h-px w-6 bg-cream"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="h-px w-6 bg-cream"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="h-px w-6 bg-cream"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className="overflow-hidden border-t border-cream/10 bg-espresso-950 md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {SITE.nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block py-3 font-display text-2xl italic text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Button href={SITE.contact.phoneHref} variant="primary" className="w-full">
                  Order Now
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative py-1 text-sm font-medium tracking-wide transition-colors",
        active ? "text-cream" : "text-cream/70 hover:text-cream",
      )}
    >
      {children}
      <span
        className={cn(
          "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-amber transition-transform duration-300 ease-out group-hover:scale-x-100",
          active && "scale-x-100",
        )}
      />
    </Link>
  );
}
