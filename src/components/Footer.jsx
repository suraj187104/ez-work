export default function Footer() {
  return (
    <footer className="bg-brand-brown text-peach-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 text-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold">V Films</p>
          <p className="mt-2 text-peach-100/80">© {new Date().getFullYear()} Varnan Studios. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-peach-100/70">
          <a href="#services" className="transition hover:text-peach-50">
            Services
          </a>
          <a href="#our-story" className="transition hover:text-peach-50">
            Story
          </a>
          <a href="#highlight-reel" className="transition hover:text-peach-50">
            Highlights
          </a>
          <a href="#contact" className="transition hover:text-peach-50">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
