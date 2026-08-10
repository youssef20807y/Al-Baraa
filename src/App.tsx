import { lazy, Suspense } from 'react'
import Header from './components/Header'

const Hero = lazy(() => import('./components/Hero'))
const About = lazy(() => import('./components/About'))
const Services = lazy(() => import('./components/Services'))
const Projects = lazy(() => import('./components/Projects'))
const Videos = lazy(() => import('./components/Videos'))
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'))
const Gallery = lazy(() => import('./components/Gallery'))
const Reviews = lazy(() => import('./components/Reviews'))
const Location = lazy(() => import('./components/Location'))
const Contact = lazy(() => import('./components/Contact'))
const CTA = lazy(() => import('./components/CTA'))
const Footer = lazy(() => import('./components/Footer'))

// Loading fallback component
const SectionLoader = () => (
  <div className="min-h-[200px] flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" role="status" aria-label="جارٍ التحميل" />
  </div>
)

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section id="hero">
          <Suspense fallback={<SectionLoader />}>
            <Hero />
          </Suspense>
        </section>
        <section id="about">
          <Suspense fallback={<SectionLoader />}>
            <About />
          </Suspense>
        </section>
        <section id="services">
          <Suspense fallback={<SectionLoader />}>
            <Services />
          </Suspense>
        </section>
        <section id="projects">
          <Suspense fallback={<SectionLoader />}>
            <Projects />
          </Suspense>
        </section>
        <section id="videos">
          <Suspense fallback={<SectionLoader />}>
            <Videos />
          </Suspense>
        </section>
        <section id="why-choose-us">
          <Suspense fallback={<SectionLoader />}>
            <WhyChooseUs />
          </Suspense>
        </section>
        <section id="gallery">
          <Suspense fallback={<SectionLoader />}>
            <Gallery />
          </Suspense>
        </section>
        <section id="reviews">
          <Suspense fallback={<SectionLoader />}>
            <Reviews />
          </Suspense>
        </section>
        <section id="location">
          <Suspense fallback={<SectionLoader />}>
            <Location />
          </Suspense>
        </section>
        <section id="contact">
          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>
        </section>
        <section id="cta">
          <Suspense fallback={<SectionLoader />}>
            <CTA />
          </Suspense>
        </section>
      </main>
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </div>
  )
}

export default App