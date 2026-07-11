"use client";

export function NewsletterForm() {
  return (
    <form
      className="flex overflow-hidden rounded-full border border-cream/20 bg-espresso focus-within:border-amber"
      onSubmit={(e) => e.preventDefault()}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="you@email.com"
        className="w-full bg-transparent px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 bg-amber px-4 text-sm font-semibold text-espresso transition-colors duration-300 hover:bg-cream"
      >
        Join
      </button>
    </form>
  );
}
