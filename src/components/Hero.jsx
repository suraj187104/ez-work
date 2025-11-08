export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-peach-50">
      <img
        src="/assets/mandala-hero.svg"
        alt="Mandala background"
        className="pointer-events-none absolute -left-32 -top-40 w-[32rem] max-w-none opacity-80"
      />
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className="pointer-events-none absolute -right-40 top-16 w-[20rem] max-w-none opacity-70"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-16 px-4 pb-24 pt-24 md:flex-row md:items-start md:gap-24">
        <div className="relative flex w-full flex-1 items-center justify-center md:justify-start">
          <div className="relative flex flex-col items-center md:items-start">
            <span className="text-[3.75rem] font-bold tracking-tight text-brand-brown md:text-[5rem]">
              <span className="text-brand-orange">V</span>
              Films
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.75em] text-brand-brown/60">
              Films · Brands · Art
            </p>
            <p className="mt-6 max-w-sm text-center text-base leading-relaxed text-brand-brown/80 md:text-left">
              Varnan is where stories find their voice and form. We turn ideas into frames that feel warm, intimate, and timeless.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-1 flex-col items-center text-center md:items-start md:text-left">
          <h1 className="font-display text-[2.75rem] leading-snug text-brand-brown md:text-[3.25rem]">
            Every project is more than just a brief—it is a new chapter waiting to be written.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-brown/80">
            We craft documentaries, brand experiences, and cultural showcases that celebrate people. Our approach blends research,
            storytelling, and design to create art that resonates across screens and stages.
          </p>
          <a
            href="#services"
            className="group mt-10 inline-flex items-center gap-3 rounded-full border border-brand-orange px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-brand-orange transition hover:bg-brand-orange hover:text-white"
          >
            Explore Now
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
