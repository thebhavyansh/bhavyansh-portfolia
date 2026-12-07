import Link from 'next/link'
import { cases } from '@/content/cases'
import { pageMeta } from '@/lib/meta'
import '../inside.css'

export const metadata = pageMeta('Professional experience', 'Product ownership, architecture decisions and production engineering at Square Yards.', '/experience')

const ownership = [
  ['Define the workflow', 'Work with stakeholders to understand the task, prioritize the features that unblock it, and translate business requirements into an implementation.'],
  ['Build across the stack', 'Design APIs and data flows, implement backend processing and the interfaces people use to operate it, then test and debug the complete workflow.'],
  ['Own the release', 'Manage production releases, demonstrate features to stakeholders and troubleshoot issues after delivery.'],
]

export default function ExperiencePage() {
  return <main id="main-content" className="inside-page wrap">
    <header className="inside-intro">
      <p className="eyebrow">Professional experience</p>
      <h1>Engineering at<br />Square Yards<span>.</span></h1>
      <p>I build the software behind customer engagement and lending operations, from scheduled AI calls to the workbench a relationship manager uses between conversations.</p>
    </header>
    <section className="inside-split">
      <aside className="inside-date"><span className="inside-mark" />July 2025 — Present</aside>
      <div><h2>Software Engineer</h2>
        <p>I own business-critical features from the first stakeholder conversation through release and production support. That includes designing the workflow, choosing how services communicate and making failures recoverable.</p>
        <div className="inside-role-list">{cases.filter(item => item.kind === 'Professional').map(item => <Link key={item.slug} href={'/projects/' + item.slug}>
          <span className="inside-meta">{item.category}</span>
          <h3>{item.title}</h3><p>{item.summary}</p><span className="inside-textlink">Read case study</span>
        </Link>)}</div>
      </div>
    </section>
    <section className="inside-split"><div><p className="eyebrow">Product ownership</p><h2>From brief to release</h2></div><dl className="inside-dl">
      {ownership.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
    </dl></section>
    <section className="inside-split"><div><p className="eyebrow">Production decision</p><h2>A dashboard under load</h2></div>
      <div><p>On the calling platform, webhook bursts can exceed 1,000 requests per second. The dashboard needs to show campaign progress while the event pipeline handles duplicate deliveries and failed work.</p>
      <p>I used idempotent webhook processing and Redis-based coordination, then coalesced high-frequency dashboard updates into 10-second batches over Server-Sent Events. Operators could follow campaigns while the interface consumed fewer updates.</p>
      <Link className="inside-textlink" href="/projects/ai-calling-platform">Explore the calling platform</Link></div>
    </section>
  </main>
}
