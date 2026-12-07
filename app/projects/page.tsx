import { cases } from '@/content/cases'
import { pageMeta } from '@/lib/meta'
import ProjectFilter from '@/components/ProjectFilter'
import '../inside.css'

export const metadata = pageMeta('Engineering projects', 'Explore production engineering at Square Yards and personal system design studies by Bhavyansh Tomar.', '/projects')

export default function ProjectsPage() {
  const projects = cases.map(({slug, title, summary, kind, status, category, stack}) => ({slug, title, summary, kind, status, category, stack}))
  return <main id="main-content" className="inside-page wrap">
    <header className="inside-intro">
      <p className="eyebrow">Project index</p>
      <h1>Engineering work<span>.</span></h1>
      <p>Inside the systems I build, from campaign infrastructure and secure lending workflows to the architectures I’m exploring next.</p>
    </header>
    <ProjectFilter projects={projects} />
  </main>
}
