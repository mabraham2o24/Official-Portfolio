import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

import { ThemeProvider } from './context/ThemeContext'

import './App.css'

function App() {
  return (
    <ThemeProvider>
      <Navigation />

      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </ThemeProvider>
  )
}

export default App