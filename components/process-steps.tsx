import { Stagger, StaggerItem } from "@/components/reveal";
import { scaleIn } from "@/lib/motion";

const STEPS = [
  {
    n: "01",
    title: "Cook with care",
    body: "Every pot starts with fresh, market-bought ingredients and a recipe perfected since 2019.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
        <path
          d="M8 18h24v6a12 12 0 0 1-24 0v-6Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M14 18c0-3 2-4 2-7M20 18c0-3 2-4 2-7M26 18c0-3 2-4 2-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Choose your food",
    body: "Browse signature plates and trending favorites — every dish plated fresh to order.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
        <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="20" cy="20" r="5.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Fast delivery",
    body: "Hot, fresh, and on time — across Accra, packed to travel as well as it tastes at the table.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
        <path
          d="M6 26h4M10 26a3 3 0 1 0 6 0M10 26h11m0 0a3 3 0 1 0 6 0m-6 0h4l3-6h-7m0 0V13H14a2 2 0 0 0-2 2v3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function ProcessSteps({ tone = "dark" }: { tone?: "dark" | "cream" }) {
  const numberClass = tone === "cream" ? "text-espresso/35" : "text-cream/35";
  const titleClass = tone === "cream" ? "text-espresso" : "text-cream";
  const bodyClass = tone === "cream" ? "text-espresso/65" : "text-cream/60";
  const lineClass = tone === "cream" ? "from-espresso/25" : "from-cream/20";

  return (
    <Stagger className="grid gap-10 sm:grid-cols-3 sm:gap-6" stagger={0.15}>
      {STEPS.map((step, i) => (
        <StaggerItem key={step.n} variants={scaleIn} className="relative">
          <div className="flex flex-col gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber/10 text-amber">
              {step.icon}
            </div>
            <div>
              <span className={`font-sans text-xs font-semibold tracking-[0.3em] ${numberClass}`}>{step.n}</span>
              <h3 className={`mt-2 font-display text-2xl ${titleClass}`}>{step.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${bodyClass}`}>{step.body}</p>
            </div>
          </div>
          {i < STEPS.length - 1 ? (
            <div className={`absolute right-[-1.25rem] top-8 hidden h-px w-8 bg-gradient-to-r ${lineClass} to-transparent sm:block`} />
          ) : null}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
