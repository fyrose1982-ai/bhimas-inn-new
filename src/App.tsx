import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import MapSection from './sections/MapSection'
import FAQ from './sections/FAQ'
import Location from './sections/Location'
import Attractions from './sections/Attractions'
import Rooms from './sections/Rooms'
import Amenities from './sections/Amenities'
import Gallery from './sections/Gallery'
import Reviews from './sections/Reviews'
import Contact from './sections/Contact'
import BookNow from './components/BookNow'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Rooms />
        <MapSection />
        <Amenities />
        <Gallery />
        <Location />
        <Attractions />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BookNow />
    </>
  )
}
