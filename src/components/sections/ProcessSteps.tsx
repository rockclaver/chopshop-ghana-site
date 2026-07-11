import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";

function CookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 18c0-6 4.5-11 10-11s10 5 10 11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="8" y="18" width="24" height="4" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 22l1.8 9.5a2 2 0 0 0 2 1.6h10.4a2 2 0 0 0 2-1.6L29 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChooseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="20" cy="19" r="11" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 12v7l5 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 32l2-4M26 32l-2-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function DeliveryIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="14" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M22 18h6l4 4v3h-10v-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="14" cy="28" r="2.6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="28" cy="28" r="2.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

const steps = [
  {
    icon: CookIcon,
    title: "Cook with care",
    description: "Every stew, gravy and grill is prepped fresh each morning and cooked to order — never rushed.",
  },
  {
    icon: ChooseIcon,
    title: "Choose your food",
    description: "Browse rice, yam, banku, seafood and grills, and build a plate that fits exactly what you're craving.",
  },
  {
    icon: DeliveryIcon,
    title: "Fast delivery",
    description: "Hot food, on time. We package for the journey so it arrives tasting like it just left the pan.",
  },
];

export function ProcessSteps() {
  return (
    <section className="relative bg-espresso-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber">How We Serve You</p>
          <h2 className="mt-4 text-balance font-display text-4xl italic leading-tight text-cream sm:text-5xl">
            Three steps between you and a great meal
          </h2>
        </Reveal>

        <RevealGroup className="relative mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
          <div className="pointer-events-none absolute inset-x-0 top-10 hidden border-t border-dashed border-cream/15 sm:block" />
          {steps.map((step, i) => (
            <RevealItem key={step.title} className="relative">
              <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-cream/15 bg-espresso-950 text-amber">
                <step.icon className="h-8 w-8" />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-amber font-display text-xs italic text-espresso-950">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl italic text-cream">{step.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/55">{step.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
