import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Thanks from './components/Thanks'
import Footer from './components/Footer'

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Education />
      <Resume />
      <Contact />
      <Thanks />
      <Footer />
    </main>
  )
}

export default App