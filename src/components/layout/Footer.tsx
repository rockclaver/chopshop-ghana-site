import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { navLinks, siteConfig, socialLinks } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="grain relative overflow-hidden bg-espresso-light">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              Ghanaian flavor, elevated. Fresh, bold, and made to satisfy — every single
              plate, served from the heart of Accra.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-xs text-cream/70 transition-colors duration-300 hover:border-amber hover:text-amber"
                >
                  {social.label.slice(0, 1)}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">
              Navigate
            </h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-sweep text-sm text-cream/70 hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-cream/70">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="link-sweep hover:text-cream">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className="link-sweep hover:text-cream">
                  {siteConfig.phone}
                </a>
              </li>
              <li>{siteConfig.hours}</li>
              <li>{siteConfig.address}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">
              Stay in the loop
            </h3>
            <p className="text-sm text-cream/60">
              Get first word on new dishes and weekly specials.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/45 sm:flex-row">
          <p>&copy; {year} ChopShop Ghana. All rights reserved.</p>
          <p>Made with care in Accra.</p>
        </div>
      </div>
    </footer>
  );
}
