"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";

import { Logo } from "@/components/logo";
import { NavLink } from "@/components/nav-link";
import { Reveal } from "@/components/reveal";
import { fadeUpSmall } from "@/lib/motion";

const SOCIALS = ["Instagram", "Facebook", "X"] as const;

const ICONS: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5">
      <path
        d="M14 9h2.5V6H14c-1.93 0-3.5 1.57-3.5 3.5V11H8v3h2.5v6h3v-6H16l.5-3h-3V9.9c0-.5.4-.9.5-.9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5">
      <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer id="contact" className="relative border-t border-cream/10 bg-espresso">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <Reveal variants={fadeUpSmall}>
          <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
            <div className="max-w-xs">
              <Logo className="h-9 w-auto" />
              <p className="mt-5 text-sm leading-relaxed text-cream/55">
                Ghanaian flavor, elevated. Fresh, bold, and made to satisfy — every single plate, served
                from the heart of Accra.
              </p>
              <div className="mt-6 flex gap-4">
                {SOCIALS.map((social) => (
                  <span
                    key={social}
                    role="img"
                    aria-label={`${social} (coming soon)`}
                    title={`${social} — coming soon`}
                    className="flex h-9 w-9 cursor-default items-center justify-center rounded-full border border-cream/15 text-cream/40"
                  >
                    {ICONS[social]}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
                Explore
              </h3>
              <ul className="mt-5 flex flex-col gap-3 text-sm text-cream/75">
                <li>
                  <NavLink href="/">Home</NavLink>
                </li>
                <li>
                  <NavLink href="/menu">Menu</NavLink>
                </li>
                <li>
                  <NavLink href="/#about">About</NavLink>
                </li>
                <li>
                  <NavLink href="/#contact">Contact</NavLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
                Visit
              </h3>
              <ul className="mt-5 flex flex-col gap-3 text-sm text-cream/75">
                <li>Accra, Ghana</li>
                <li>Mon–Fri, 9am–5pm</li>
                <li>
                  <a href="tel:+233302779009" className="transition-colors hover:text-amber">
                    0302 779 009
                  </a>
                </li>
                <li>
                  <a href="mailto:support@chopshopgh.com" className="transition-colors hover:text-amber">
                    support@chopshopgh.com
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
                Stay in the loop
              </h3>
              <p className="mt-5 text-sm text-cream/55">
                New dishes, weekly specials, and Accra-only drops — straight to your inbox.
              </p>
              <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email address"
                  className="w-full min-w-0 rounded-full border border-cream/20 bg-transparent px-4 py-2.5 text-sm text-cream placeholder:text-cream/35 outline-none transition-colors focus:border-amber"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  className="shrink-0 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-espresso"
                >
                  Join
                </motion.button>
              </form>
              <AnimatePresence>
                {submitted ? (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 text-xs text-amber"
                  >
                    Thanks — you&apos;re on the list.
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ChopShop Ghana. All rights reserved.</p>
          <p>Made with care in Accra.</p>
        </div>
      </div>
    </footer>
  );
}
