'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AudioLines, Blocks, CircuitBoard, Layers3, Workflow } from 'lucide-react'

type Project = {
  slug: string
  title: string
  summary: string
  kind: string
  category: string
  status: string
  stack: readonly string[]
}

const icons = [AudioLines, Workflow, Layers3, Blocks, CircuitBoard]

export default function ProjectFilter({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState('')
  const categories = Array.from(new Set(projects.map(project => project.category)))
  const visible = projects.filter(project => !category || project.category === category)
  return <>
    <div className="inside-filters">
      <label htmlFor="project-category">Filter by discipline</label>
      <select id="project-category" value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">All disciplines</option>
        {categories.map(item => <option key={item}>{item}</option>)}
      </select>
      <span aria-live="polite">{visible.length} {visible.length === 1 ? 'case study' : 'case studies'}</span>
    </div>
    {['Professional', 'Personal'].map(kind => {
      const group = visible.filter(project => project.kind === kind)
      return group.length > 0 && <section className="inside-index-group" key={kind}>
        <h2>{kind === 'Professional' ? 'Professional engineering work' : 'Personal engineering projects'}</h2>
        <div className="inside-project-grid">
          {group.map(project => {
            const Icon = icons[projects.indexOf(project) % icons.length]
            return <Link href={'/projects/' + project.slug} className="inside-card" key={project.slug}>
              <div className="inside-card-head"><Icon size={30} strokeWidth={1.4} /><span>{project.status}</span></div>
              <p className="inside-meta">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="inside-tags" aria-label="Technologies">{project.stack.slice(0,4).map(tool => <li key={tool}>{tool}</li>)}</ul>
            </Link>
          })}
        </div>
      </section>
    })}
  </>
}
