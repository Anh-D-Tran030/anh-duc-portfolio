import { useEffect } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Header from './components/Header'
import Hero from './components/Hero'
import MoreProjects from './components/MoreProjects'
import ProjectPage from './components/ProjectPage'
import Skills from './components/Skills'
import Vaylo from './components/Vaylo'
import Work from './components/Work'
import { projects } from './data/projects'
import { site } from './data/site'
import { useActiveSection } from './hooks/useActiveSection'
import { useProjectRoute } from './hooks/useProjectRoute'

const HOME_TITLE = document.title

export default function App() {
  const { open, travelling, rememberScroll } = useProjectRoute()
  const section = useActiveSection()
  const project = projects.find(({ id }) => id === open)

  useEffect(() => {
    document.title = project ? `${project.title} | ${site.name}` : HOME_TITLE
  }, [project])

  return (
    <>
      <Header active={project ? 'work' : section} />
      <main className="wrap">
        {/* The home page stays mounted, so its scroll position and trained light survive. */}
        <div id="home" hidden={!!project} onClickCapture={rememberScroll}>
          <Hero />
          <Work travelling={travelling} />
          <Vaylo />
          <About />
          <MoreProjects />
          <Experience />
          <Skills />
          <Contact />
        </div>
        {project && <ProjectPage key={project.id} project={project} travelling={travelling === project.id} />}
      </main>
    </>
  )
}
