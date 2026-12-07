import { Navbar } from './components/Navbar'
import { Hero } from './components/sections/Hero'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Education } from './components/sections/Education'
import { Achievements } from './components/sections/Achievements'
import { Contact } from './components/sections/Contact'
import { AmbientBackdrop } from './components/background/AmbientBackdrop'
import { SectionSidebar } from './components/background/SectionSidebar'
import { ScrollProvider } from './components/ScrollProvider'
import ClickSpark from './components/reactbits/ClickSpark'
import GradualBlur from './components/reactbits/GradualBlur'
import { useActiveSection } from './hooks/useActiveSection'

function App() {
  useActiveSection()

  return (
    <ClickSpark
      sparkColor={['#CCFF00', '#00F0FF', '#FF2E9B', '#F5F1E8']}
      sparkSize={12}
      sparkRadius={28}
      sparkCount={10}
      sparkWidth={2}
      duration={440}
      easing="ease-out"
      shape="star"
      glow={0.55}
      ring={true}
      layer="front"
      className="min-h-screen w-full"
    >
      <ScrollProvider>
        <AmbientBackdrop />
        <SectionSidebar />

        {/* Subtle progressive blur behind the fixed top Navbar */}
        <GradualBlur
          position="top"
          target="page"
          height="4.5rem"
          strength={1.0}
          layers={6}
          curve="ease-out"
          opacity={0.85}
          tint="rgba(14, 14, 16, 0.3)"
          zIndex={30}
        />

        {/* Navbar sits outside z-10 wrapper so z-50 stays crisp above GradualBlur */}
        <Navbar />

        <div className="relative z-10 min-h-screen w-full overflow-x-clip">
          <main className="relative">
            <Hero />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Achievements />
            <Contact />
          </main>
        </div>

        <GradualBlur
          position="bottom"
          target="page"
          height="2.75rem"
          strength={0.8}
          layers={5}
          curve="ease-out"
          opacity={0.75}
          tint="rgba(14, 14, 16, 0.28)"
          autoHide={true}
          zIndex={30}
        />
      </ScrollProvider>
    </ClickSpark>
  )
}

export default App
