import './App.css'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import Hero from './components/Hero'
import HighlightReel from './components/HighlightReel'
import Navbar from './components/Navbar'
import OurStory from './components/OurStory'
import ServiceSection from './components/ServiceSection'
import TeamSection from './components/TeamSection'

const serviceContent = [
  {
    id: 'services',
    title: 'Film Production',
    quote: 'Filmmaking is a chance to live many lifetimes.',
    quoteAuthor: 'Robert Altman',
    description:
      'We see films as portals to new worlds. From research and scripting to final colour grades, every frame is crafted with empathy and intention.',
    bulletItems: [
      'Documentaries & Anthologies',
      'Short Films & Digital Series',
      'Brand & Ad Films',
      '2D / 3D Animation Narratives',
      'Sound & Music Supervision',
    ],
    imageSrc: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Director monitoring a film production set',
  },
  {
    id: 'branding',
    title: 'Branding & Communication',
    quote: 'A brand is a voice, and a product is a souvenir.',
    quoteAuthor: 'Lisa Gansky',
    description:
      'We help brands speak like people. Strategies, words, visuals, and experiences that feel lived in, not manufactured.',
    bulletItems: [
      'Narrative Strategy & Positioning',
      'Content & Campaign Architecture',
      'Social Media & Community Building',
      'Rebranding & Identity Systems',
    ],
    imageSrc: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Creative team collaborating over branding moodboards',
    flip: true,
  },
  {
    id: 'art-curation',
    title: 'Art Curation',
    quote: 'Take art where it belongs, to the people.',
    quoteAuthor: 'Vermita Verma',
    description:
      'We curate festivals, live experiences, and exhibitions that amplify the power of collective storytelling and public art.',
    bulletItems: [
      'Festival Programming',
      'Artist Collaborations',
      'Immersive Installations',
      'Workshops & Community Labs',
    ],
    imageSrc: '/assets/art-curation.svg',
    imageAlt: 'Stylised gallery frames representing curated art experiences',
  },
]

const highlightItems = [
  {
    id: 'women-in-film',
    title: 'Voices of Change',
    description: 'A three-part series celebrating women-led cinema in India.',
    imageSrc: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'brand-experience',
    title: 'Memories for Brands',
    description: 'Immersive brand experience created for a festival audience.',
    imageSrc: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'art-festival',
    title: 'City as a Canvas',
    description: 'A traveling art festival curated across five Indian cities.',
    imageSrc: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function App() {
  return (
    <div className="bg-peach-50 text-brand-brown">
      <Navbar />
      <main>
        <Hero />
        {serviceContent.map((section) => (
          <ServiceSection key={section.id} {...section} />
        ))}
  <OurStory />
  <HighlightReel items={highlightItems} />
        <TeamSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
