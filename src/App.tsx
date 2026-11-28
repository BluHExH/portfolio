import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Capabilities from './components/Capabilities'
import Projects from './components/Projects'
import FeaturedScroll from './components/FeaturedScroll'
import Skills from './components/Skills'
import Stats from './components/Stats'
import About from './components/About'
import Experience from './components/Experience'
import Explore from './components/Explore'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Capabilities />
        <Projects />
        <FeaturedScroll />
        <Skills />
        <Stats />
        <About />
        <Experience />
        <Explore />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
