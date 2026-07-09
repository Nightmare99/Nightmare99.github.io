import { Navbar } from "./components/Navbar"
import { Hero } from "./components/sections/Hero"
import { Experience } from "./components/sections/Experience"
import { Projects } from "./components/sections/Projects"
import { Skills } from "./components/sections/Skills"
import { Education } from "./components/sections/Education"
import { Achievements } from "./components/sections/Achievements"
import { Contact } from "./components/sections/Contact"
import { SystemMapCanvas } from "./components/scene/SystemMapCanvas"
import { SceneOverlay } from "./components/scene/SceneOverlay"
import { ScrollProvider } from "./components/ScrollProvider"
import { useActiveSection } from "./hooks/useActiveSection"

function App() {
  useActiveSection()

  return (
    <ScrollProvider>
      <SystemMapCanvas />
      <SceneOverlay />
      <div className="relative z-10 min-h-screen w-full overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Achievements />
          <Contact />
        </main>
      </div>
    </ScrollProvider>
  )
}

export default App
