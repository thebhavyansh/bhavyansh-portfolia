import Link from 'next/link'
import { Activity, AudioLines, Braces, CircuitBoard, Layers3, Network, Workflow } from 'lucide-react'
import { SystemArtwork, WorkArtwork } from '@/components/HomeArtwork'
import { cases } from '@/content/cases'
import { links, metrics, profile } from '@/content/profile'
import { pageMeta } from '@/lib/meta'
import './home.css'

export const metadata = pageMeta('Bhavyansh Tomar | Software Engineer', 'Engineering case studies in AI calling infrastructure, real-time campaign monitoring and digital lending by Bhavyansh Tomar.', '/')

const disciplines = [
  {title: 'Backend engineering', detail: 'Transactional workflows and APIs linking financial documents, banking services and operational tools.', icon: Layers3},
  {title: 'Real-time systems', detail: 'Distributed coordination, idempotent webhooks and batched updates for live campaign dashboards.', icon: Network},
  {title: 'Applied AI', detail: 'Voice agents, sanction letter verification and bank statement extraction embedded in product workflows.', icon: CircuitBoard},
]

export default function HomePage() {
  const professional = cases.filter(project => project.kind === 'Professional')
  const personal = cases.filter(project => project.kind === 'Personal')
  return <main id="main-content" className="home">
    <section className="home-hero wrap" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="home-kicker"><span aria-hidden="true"/> {profile.role} at {profile.company}</p>
        <h1 id="intro-title">{profile.name.split(' ')[0]}<br/>{profile.name.split(' ').slice(1).join(' ')}<span>.</span></h1>
        <p className="hero-description">I build backend systems for AI calling, real-time campaign monitoring and digital lending.</p>
        <div className="hero-actions">
          <Link href="/projects" className="home-action primary">Explore my work</Link>
          <Link href="/experience" className="home-action secondary">View experience</Link>
          <a href="#contact" className="quiet-link">Contact me</a>
          {links.resume && <a href={links.resume} className="quiet-link" download>Download résumé</a>}
        </div>
      </div>
      <SystemArtwork/>
    </section>

    <section className="wrap" aria-label="Engineering impact">
      <dl className="home-metrics">{metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
    </section>

    <section className="home-work wrap" aria-labelledby="work-title">
      <div className="home-section-head"><div><p className="eyebrow">Professional work</p><h2 id="work-title">Selected engineering work<span>.</span></h2></div><Link href="/projects" className="quiet-link">All projects</Link></div>
      <div className="work-grid">{professional.map(project => <Link href={`/projects/${project.slug}`} className="work-card" key={project.slug}>
        <div className={`work-art-panel work-${project.slug}`}><WorkArtwork slug={project.slug}/></div>
        <div className="work-card-copy"><p className="home-meta">{project.category}</p><h3>{project.title}</h3><p>{project.summary}</p>
        <div className="home-tags">{project.stack.slice(0,3).map(tech => <span key={tech}>{tech}</span>)}</div></div>
      </Link>)}</div>
    </section>

    <section className="home-section home-experience wrap" aria-labelledby="experience-title">
      <div><p className="eyebrow">Experience</p><h2 id="experience-title">Square Yards<span>.</span></h2></div>
      <div><p className="home-meta"><span className="date-dot"/>July 2025 — Present</p><h3>{profile.role}</h3><p>I work directly with stakeholders on customer engagement and lending products, from defining the workflow to shipping it and investigating production issues.</p><Link href="/experience" className="quiet-link">Career timeline and responsibilities</Link></div>
    </section>

    <section className="home-section wrap" aria-labelledby="studies-title">
      <div className="home-section-head"><div><p className="eyebrow">Personal projects</p><h2 id="studies-title">Engineering studies<span>.</span></h2></div></div>
      <div className="study-list">{personal.map(project => <Link className="study-item" href={`/projects/${project.slug}`} key={project.slug}>
        <div className="study-icon">{project.slug === 'eventflux' ? <Activity aria-hidden="true"/> : project.slug === 'support-ai' ? <Workflow aria-hidden="true"/> : <Braces aria-hidden="true"/>}</div>
        <div><span className="home-meta">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p></div><span className="home-status">{project.status}</span>
      </Link>)}</div>
    </section>

    <section className="home-section wrap" aria-labelledby="expertise-title">
      <div className="home-section-head"><div><p className="eyebrow">Technical expertise</p><h2 id="expertise-title">Engineering practice<span>.</span></h2></div></div>
      <div className="practice-grid">{disciplines.map(({title,detail,icon: Icon}) => <article key={title}><Icon strokeWidth={1.5} size={25} aria-hidden="true"/><h3>{title}</h3><p>{detail}</p></article>)}</div>
    </section>

    <section className="home-section wrap home-about" aria-labelledby="about-title">
      <div><p className="eyebrow">About me</p><h2 id="about-title">From workflow<br/>to production<span>.</span></h2></div>
      <div><p>I’m a computer science graduate from RGIPT. I like working on the parts of a product that a user feels immediately, whether that’s a campaign dashboard keeping up with a burst of activity or a lender getting a document checked.</p>
      <p><AudioLines size={18} aria-hidden="true"/>On the calling platform, I explored streaming alternatives with AI, then implemented and validated a 10-second SSE batching interval for dashboard updates.</p>
      <Link className="quiet-link" href="/about">More about my approach</Link></div>
    </section>
  </main>
}
