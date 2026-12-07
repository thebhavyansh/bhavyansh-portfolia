import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Architecture } from '@/components/Architecture'
import { cases } from '@/content/cases'
import { pageMeta } from '@/lib/meta'
import './case.css'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = cases.find(item => item.slug === slug)
  if (!study) notFound()
  return pageMeta(study.title, study.summary, '/projects/' + slug)
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params
  const study = cases.find(item => item.slug === slug)
  if (!study) notFound()
  const planned = study.status === 'Planned'
  const sections = [
    ['overview', 'Problem and scope'], ['architecture', 'Architecture'],
    ['decisions', 'Design decisions'], ['contribution', planned ? 'Project status' : 'My contributions'],
    ['validation', 'Verification and next steps'],
  ]
  const scope = [
    { label: 'Functional requirements', items: study.requirements },
    { label: 'Operating constraints', items: study.constraints },
  ]
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'TechArticle', headline: study.title,
    description: study.summary, author: { '@type': 'Person', name: 'Bhavyansh Tomar' },
    about: { '@type': 'Thing', name: study.title }, keywords: study.stack,
  }

  return <main id="main-content" className="wrap case-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,'\\u003c')}} />
    <div className="case-header">
      <nav aria-label="Breadcrumb"><Link href="/projects">Projects</Link><span aria-hidden="true"> / </span>{study.kind} engineering</nav>
      <p className="eyebrow">{study.category}</p>
      <h1>{study.title}</h1>
      <p className="case-subtitle">{study.subtitle}</p>
      <p className="case-summary">{study.summary}</p>
      <div className="case-meta"><span className="case-status">{study.status}</span>{study.kind === 'Professional' ? 'Square Yards · Professional experience' : 'Independent project · Design proposal'}</div>
    </div>
    <div className="case-layout">
      <aside><nav aria-label="Case study sections"><p>In this study</p>{sections.map(([id,label]) => <a href={'#'+id} key={id}>{label}</a>)}</nav></aside>
      <div className="case-body">
        <section id="overview"><h2>Problem and scope</h2><p>{study.problem}</p><p>{study.motivation}</p>
          <div className="case-requirements">{scope.map(({label,items}) => <div key={label}><h3>{label}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></div>)}</div>
          <h3>{planned ? 'Proposed stack' : 'Technology stack'}</h3><ul className="case-stack">{study.stack.map(item=><li key={item}>{item}</li>)}</ul>
        </section>
        <section id="architecture"><h2>{planned ? 'Proposed architecture' : 'Conceptual architecture'}</h2>
          <p>{study.lifecycle}</p>
          {study.architecture.map((diagram,i) => <Architecture diagram={diagram} key={diagram.title} id={'diagram-'+i}/>)}
          <h3>Data design</h3><p>{study.data}</p>
        </section>
        <section id="decisions"><h2>Design decisions</h2>{study.decisions.map(note=><div key={note.title}><h3>{note.title}</h3><p>{note.text}</p></div>)}</section>
        <section id="contribution"><h2>{planned ? 'Project status' : 'My contributions'}</h2><ul>{study.contributions.map(item=><li key={item}>{item}</li>)}</ul></section>
        <section id="validation"><h2>Verification and next steps</h2><p>{study.validation}</p><h3>{planned ? 'Implementation and test plan' : 'Future evaluation'}</h3><p>{study.next}</p></section>
        <Link className="case-back" href="/projects">Browse all projects</Link>
      </div>
    </div>
  </main>
}
