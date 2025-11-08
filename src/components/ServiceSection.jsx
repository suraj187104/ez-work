export default function ServiceSection({
  id,
  title,
  quote,
  quoteAuthor,
  description,
  bulletItems,
  imageSrc,
  imageAlt,
  flip = false,
}) {
  return (
    <section
      id={id}
      className="relative overflow-hidden bg-peach-50 py-16 sm:py-24"
    >
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className={`pointer-events-none absolute w-[18rem] max-w-none opacity-50 ${flip ? '-left-44 bottom-10 rotate-180' : '-right-40 top-0'}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-brand-orange/10 opacity-60" aria-hidden />

      <div className={`mx-auto flex w-full max-w-6xl flex-col gap-14 px-4 md:flex-row md:items-center md:gap-20 ${flip ? 'md:flex-row-reverse' : ''}`}>
        <div className="flex-1">
          <span className="inline-flex rounded-full bg-peach-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-brand-brown/70">
            V Films
          </span>
          <blockquote className="mt-6 max-w-xl text-xl font-display italic leading-snug text-brand-brown">
            “{quote}”
            {quoteAuthor ? <span className="mt-3 block text-sm font-sans font-semibold uppercase tracking-[0.35em] text-brand-brown/60">{quoteAuthor}</span> : null}
          </blockquote>
          <p className="mt-8 text-lg leading-relaxed text-brand-brown/85">{description}</p>
          <ul className="mt-8 space-y-4 text-brand-brown">
            {bulletItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span aria-hidden className="mt-2 inline-flex h-2 w-2 flex-none rounded-full bg-brand-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href="#highlight-reel"
            className="group mt-10 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-brand-orange"
          >
            Explore Now
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </a>
        </div>

        <div className="relative flex flex-1 justify-center">
          <div className="relative w-full max-w-sm">
            <div className="absolute -left-6 top-8 h-16 w-16 rounded-full border border-brand-orange/30" aria-hidden />
            <div className="absolute -right-6 bottom-12 h-20 w-20 rounded-full border border-brand-orange/20" aria-hidden />
            <div className="relative rotate-[-3deg] rounded-[2.2rem] border-[12px] border-white bg-white px-2 pb-6 pt-2 shadow-[0_20px_60px_rgba(95,70,53,0.2)]">
              <div className="overflow-hidden rounded-[1.6rem]">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-[20rem] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="mt-5 text-center text-sm font-semibold uppercase tracking-[0.4em] text-brand-brown/70">{title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
