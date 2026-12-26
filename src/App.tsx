import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/sections/Hero'
import { Manifesto } from './components/sections/Manifesto'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Education } from './components/sections/Education'
import { Achievements } from './components/sections/Achievements'
import { Writing } from './components/sections/Writing'
import { Contact } from './components/sections/Contact'
import { AmbientBackdrop } from './components/background/AmbientBackdrop'
import { SectionSidebar } from './components/background/SectionSidebar'
import { ScrollProvider } from './components/ScrollProvider'
import { useActiveSection } from './hooks/useActiveSection'

function App() {
  useActiveSection()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProvider>
        <AmbientBackdrop />
        <SectionSidebar />
        <Navbar />
        <main className="relative overflow-x-clip">
          <Hero />
          <Manifesto />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Achievements />
          <Writing />
          <Contact />
        </main>
      </ScrollProvider>
    </MotionConfig>
  )
}

export default App
