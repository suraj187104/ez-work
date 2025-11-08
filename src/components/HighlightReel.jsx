import { useMemo, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

const fallbackItems = [
  {
    id: 'documentary',
    title: 'Documentary Spotlight',
    description: 'Intimate portraits for public broadcasters.',
    imageSrc: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'brand-film',
    title: 'Brand Promise Film',
    description: 'Product stories blending narrative and utility.',
    imageSrc: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'art-recap',
    title: 'Art Showcase Recap',
    description: 'Festival highlights and community gatherings.',
    imageSrc: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function HighlightReel({ items = fallbackItems }) {
  const [index, setIndex] = useState(0)
  const reels = items.length ? items : fallbackItems
  const current = useMemo(() => reels[index] ?? reels[0], [index, reels])

  const goNext = () => setIndex((prev) => (prev + 1) % reels.length)
  const goPrev = () => setIndex((prev) => (prev - 1 + reels.length) % reels.length)

  return (
    <section
      id="highlight-reel"
      className="relative overflow-hidden bg-peach-50 py-16 sm:py-24"
    >
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className="pointer-events-none absolute left-[-8rem] top-20 w-[18rem] max-w-none opacity-60"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 px-4 text-center">
        <span className="inline-flex rounded-full bg-peach-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-brand-brown/70">
          V Films
        </span>
        <div>
          <h2 className="font-display text-3xl text-brand-brown md:text-4xl">The Highlight Reel</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-brown/75">
            Moments we keep returning to—from bustling sets to quiet edit bays. Follow the reel and step behind the scenes with us.
          </p>
        </div>

        <div className="relative w-full">
          <button
            type="button"
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-brand-brown shadow-md transition hover:bg-brand-orange hover:text-white focus:outline-none"
            onClick={goPrev}
            aria-label="Previous highlight"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          <div className="mx-auto w-full max-w-3xl">
            <div className="relative overflow-hidden rounded-[2.5rem] border-[10px] border-white bg-black shadow-[0_25px_60px_rgba(95,70,53,0.25)]">
              <div
                className="absolute inset-x-0 top-0 h-8"
                style={{
                  backgroundImage: 'radial-gradient(circle at 12px 12px, rgba(255,255,255,0.85) 20%, transparent 22%)',
                  backgroundSize: '48px 24px',
                  backgroundRepeat: 'repeat',
                }}
                aria-hidden
              />
              <div
                className="absolute inset-x-0 bottom-0 h-8"
                style={{
                  backgroundImage: 'radial-gradient(circle at 12px 12px, rgba(255,255,255,0.85) 20%, transparent 22%)',
                  backgroundSize: '48px 24px',
                  backgroundRepeat: 'repeat',
                }}
                aria-hidden
              />
              <img
                key={current.id}
                src={current.imageSrc}
                alt={current.title}
                className="h-[20rem] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <button
            type="button"
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-brand-brown shadow-md transition hover:bg-brand-orange hover:text-white focus:outline-none"
            onClick={goNext}
            aria-label="Next highlight"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-brown/60">{current.title}</p>
          {current.description ? <p className="text-sm text-brand-brown/60">{current.description}</p> : null}
        </div>
      </div>
    </section>
  )
}
