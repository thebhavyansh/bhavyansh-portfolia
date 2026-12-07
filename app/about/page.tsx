import Link from 'next/link'
import { pageMeta } from '@/lib/meta'
import '../inside.css'

export const metadata = pageMeta('About Bhavyansh Tomar', 'Background, engineering skills and AI-assisted development practice of Bhavyansh Tomar.', '/about')

const practices = [
  ['Backend & data', 'Node.js, Express, REST APIs, MongoDB and Redis underpin the campaign management and lead qualification work.'],
  ['Interfaces & event processing', 'I use React and Server-Sent Events for operational interfaces, with distributed locking, deduplication, retries and background jobs behind them.'],
  ['Applied AI & integrations', 'My work connects AI voice agents, Gemini document verification, financial document extraction, telephony and messaging to business workflows.'],
]

export default function AboutPage() {
  return <main id="main-content" className="inside-page wrap">
    <header className="inside-intro"><p className="eyebrow">About me</p><h1>Bhavyansh Tomar<span>.</span></h1>
      <p>I’m a software engineer at Square Yards. I enjoy following a product question down to the details of how a system behaves under load, and back up to the person who has to use it.</p>
    </header>
    <section className="inside-split"><div><p className="eyebrow">Background</p><h2>How I work</h2></div>
      <div><p>I graduated from the Rajiv Gandhi Institute of Petroleum Technology (RGIPT) in 2025 with a B.Tech in Computer Science and Engineering. I joined Square Yards in July that year.</p>
      <p>Working on lending and customer engagement products has made me curious about what happens at the edges of a workflow. A webhook arrives twice. A document needs verification. An operator pauses a running campaign. Those details shape the architecture I choose and the tests I write.</p>
      <Link className="inside-textlink" href="/experience">View experience</Link></div>
    </section>
    <section className="inside-split"><div><p className="eyebrow">Professional practice</p><h2>Engineering toolkit</h2></div>
      <dl className="inside-dl">{practices.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
    </section>
    <section className="inside-split"><div><p className="eyebrow">In development as an engineer</p><h2>Current learning</h2></div>
      <div><p>With <Link href="/projects/support-ai">SupportAI</Link>, I’m exploring Python, FastAPI, tenant isolation and retrieval with pgvector. <Link href="/projects/eventflux">EventFlux</Link> gives me a design problem for studying Go worker pools, Kafka consumer groups and replay after failure.</p></div>
    </section>
    <section className="inside-split"><div><p className="eyebrow">AI-assisted engineering</p><h2>How I use AI</h2></div>
      <div><p>I use Claude, ChatGPT Plus, Codex and Gemini to explore architectures, debug failures, review code, evaluate refactors and generate test cases. I check suggested implementations against the requirements, read the code and test its behavior before release.</p>
      <p>For the AI calling platform, I used AI to explore alternatives for real-time campaign monitoring. I chose SSE for the one-way stream and implemented 10-second update batches. The interval trades immediate visibility of each event for fewer renders during webhook bursts.</p></div>
    </section>
  </main>
}
