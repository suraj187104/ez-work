export default function OurStory() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-peach-50 py-16 sm:py-24"
    >
      <img
        src="/assets/mandala-hero.svg"
        alt="Decorative mandala"
        className="pointer-events-none absolute -left-48 top-[-10rem] w-[28rem] max-w-none opacity-40"
      />
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className="pointer-events-none absolute bottom-[-6rem] right-[-4rem] w-[18rem] max-w-none rotate-180 opacity-50"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-brand-orange/10 via-transparent to-transparent" aria-hidden />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
        <div>
          <span className="inline-flex rounded-full bg-peach-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-brand-brown/70">
            V Films
          </span>
          <p className="mt-6 text-lg leading-relaxed text-brand-brown/85">
            A montage of familiar faces and names. Some craft films. Some build brands. Some curate art. We
            bring fresh perspectives to every story, ensuring it resonates with audiences across cultures and
            platforms.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 text-center md:text-left">
            {[
              { label: 'Projects', value: '85+' },
              { label: 'Happy Clients', value: '50+' },
              { label: 'Creative Team', value: '10+' },
            ].map((item) => (
              <div key={item.label} className="rounded-[2rem] border border-peach-200 bg-white/80 px-4 py-6 text-brand-brown shadow-card backdrop-blur">
                <p className="text-3xl font-semibold text-brand-brown md:text-4xl">{item.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-brand-brown/60">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="rounded-[2.5rem] border border-peach-200 bg-white/80 p-10 shadow-card backdrop-blur">
            <blockquote className="font-display text-2xl italic leading-snug text-brand-brown md:text-3xl">
              “Every project is more than just a brief—it is a chapter waiting to be written. Together, we craft tales that inspire,
              connect, and endure.”
            </blockquote>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.35em] text-brand-brown/60">
              Varnan Studios
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6 text-brand-brown/60">
            <span className="text-sm uppercase tracking-[0.35em]">Trusted By</span>
            <div className="flex items-center gap-4 text-lg font-semibold">
              <span>TED</span>
              <span className="text-brand-orange">•</span>
              <span>Coca-Cola</span>
              <span className="text-brand-orange">•</span>
              <span>Jaipur Lit Fest</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
