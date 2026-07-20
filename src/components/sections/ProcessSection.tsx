import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/site";

const icons = [CookIcon, ChooseIcon, DeliverIcon];

export function ProcessSection() {
  return (
    <section className="relative bg-espresso-light py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          kicker="How we serve you"
          title="From our kitchen to your table"
          align="center"
          className="mx-auto mb-16 items-center"
        />

        <Reveal group className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {processSteps.map((step, i) => {
            const Icon = icons[i];
            return (
              <RevealItem
                key={step.step}
                className="flex flex-col items-center gap-5 rounded-2xl border border-cream/10 bg-espresso px-8 py-10 text-center transition-colors duration-300 hover:border-amber/30"
              >
                <span className="font-display text-sm text-amber">{step.step}</span>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber/10 text-amber">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="font-display text-xl text-cream">{step.title}</h3>
                <p className="text-sm leading-relaxed text-cream/60">{step.description}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

function CookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 12a8 8 0 0 1 16 0M3 12h18M6 12v2a6 6 0 0 0 12 0v-2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M9 4v2M12 3v3M15 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ChooseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.5 14v6M13.5 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function DeliverIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 7h11v8H3zM14 10h4l3 3v2h-7z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
