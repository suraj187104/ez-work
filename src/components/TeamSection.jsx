export default function TeamSection() {
  return (
    <section id="team" className="relative overflow-hidden bg-peach-50 py-16 sm:py-24">
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className="pointer-events-none absolute -left-44 top-10 w-[20rem] max-w-none opacity-50"
      />
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className="pointer-events-none absolute bottom-0 right-[-6rem] w-[18rem] max-w-none rotate-180 opacity-60"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 text-center">
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -left-6 -top-8 hidden w-40 -rotate-3 rounded-[1.5rem] bg-[#FFF4C9] p-5 text-left text-sm leading-relaxed text-brand-brown shadow-[0_12px_30px_rgba(95,70,53,0.15)] md:block">
            <p className="font-semibold">Some craft films. Some build brands. Some curate art.</p>
            <p className="mt-2 text-brand-brown/70">Together we shape stories that listen closely to the world around us.</p>
          </div>
          <div className="rounded-[2.5rem] border border-peach-200 bg-white/80 p-10 shadow-card backdrop-blur">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-brown/60">Nurturing Experts</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">Take a closer look at the stories we bring to life.</h2>
            <p className="mt-4 text-base leading-relaxed text-brand-brown/75">
              Our collective is a tapestry of filmmakers, branding strategists, and art curators. The mix keeps every project grounded in human insight.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:gap-16">
          <div className="rounded-[2.5rem] border border-peach-200 bg-white/80 p-10 shadow-card backdrop-blur">
            <p className="text-lg font-semibold text-brand-brown">Film Makers</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-brown/75">
              Directors, producers, cinematographers, editors, and sound artists crafting immersive frames.
            </p>
          </div>

          <img
            src="/assets/silhouettes.svg"
            alt="Team silhouettes"
            className="w-full max-w-xl"
            loading="lazy"
          />

          <div className="rounded-[2.5rem] border border-peach-200 bg-white/80 p-10 shadow-card backdrop-blur">
            <p className="text-lg font-semibold text-brand-brown">Branding & Art Leads</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-brown/75">
              Strategists, writers, curators, and designers nurturing communities and experiences.
            </p>
          </div>
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-3 self-center rounded-full bg-brand-orange px-8 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-brand-orange/90"
        >
          Explore
          <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>
  )
}
