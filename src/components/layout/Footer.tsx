"use client";

import Link from "next/link";
import { SyntheticEvent, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/data/site";
import { cn } from "@/lib/cn";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.5 8.5h2V5.5h-2c-2 0-3.5 1.6-3.5 3.6V11H9v3h2v6h3v-6h2.2l.6-3H14v-1.4c0-.6.4-1.1 1-1.1Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const socialIcons = { Instagram: InstagramIcon, Facebook: FacebookIcon, X: XIcon };

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer id="contact" className="relative border-t border-cream/10 bg-espresso-950">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24">
        <Reveal className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo size="md" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/55">
              {SITE.taglines.secondary} Cooking fresh, Ghanaian-rooted plates in Accra since{" "}
              {SITE.founded.display}.
            </p>
            <ul className="mt-6 flex items-center gap-4">
              {SITE.socials.map((s) => {
                const Icon = socialIcons[s.label as keyof typeof socialIcons];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-colors hover:border-amber/60 hover:text-amber"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-sage">Explore</h3>
            <ul className="mt-5 space-y-3">
              {SITE.nav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-cream/70 transition-colors hover:text-amber">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-sage">Visit</h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li>
                <a href={`mailto:${SITE.contact.email}`} className="transition-colors hover:text-amber">
                  {SITE.contact.email}
                </a>
              </li>
              <li>
                <a href={SITE.contact.phoneHref} className="transition-colors hover:text-amber">
                  {SITE.contact.phone}
                </a>
              </li>
              <li>{SITE.contact.hours}</li>
              <li>{SITE.contact.address}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-sage">Stay in the loop</h3>
            <p className="mt-5 text-sm text-cream/55">
              First word on new dishes and specials. No spam, just good food.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="min-w-0 flex-1 rounded-full border border-cream/15 bg-espresso-900 px-4 py-2.5 text-sm text-cream placeholder:text-cream/35 outline-none transition-colors focus:border-amber/60"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-amber px-4 py-2.5 text-xs font-medium text-espresso-950 transition-colors hover:bg-amber-soft"
              >
                Join
              </button>
            </form>
            <p
              className={cn(
                "mt-2 text-xs text-amber transition-opacity duration-300",
                submitted ? "opacity-100" : "opacity-0",
              )}
              role="status"
            >
              Thanks — you&rsquo;re on the list.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} ChopShop Ghana. All rights reserved.</p>
          <p>Made with care in Accra.</p>
        </div>
      </div>
    </footer>
  );
}
