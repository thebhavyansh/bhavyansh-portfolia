export interface Diagram {
  title: string
  caption: string
  rows: string[][]
  edges: [number, number][]
}

interface Note {
  title: string
  text: string
}

export interface CaseStudy {
  slug: string
  title: string
  subtitle: string
  summary: string
  category: string
  kind: 'Professional' | 'Personal'
  status: 'Implemented' | 'Planned'
  stack: string[]
  problem: string
  motivation: string
  requirements: string[]
  constraints: string[]
  architecture: Diagram[]
  decisions: Note[]
  data: string
  lifecycle: string
  contributions: string[]
  validation: string
  next: string
}

export const cases: CaseStudy[] = [
  {
    slug: 'ai-calling-platform', title: 'AI Calling and Lead Qualification Platform',
    subtitle: 'Campaign orchestration and event processing', category: 'Distributed Systems',
    kind: 'Professional', status: 'Implemented',
    summary: 'A production campaign platform that schedules AI calls, processes bursts of voice-agent webhooks and streams campaign progress to operators.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'SSE'],
    problem: 'A single campaign connects a spreadsheet, an outbound schedule and a stream of asynchronous callbacks. A burst of callbacks can repeat a status change or overwhelm a dashboard with work it cannot display.',
    motivation: 'Give operators control over dispatch while keeping lead qualification, routing and campaign reporting in step with call outcomes.',
    requirements: ['Import Excel and CSV datasets and enforce daily dispatch quotas.', 'Start, pause and stop campaigns. Schedule batches for AI voice agents.', 'Process outcomes, qualify leads, route follow-ups and support WhatsApp engagement.'],
    constraints: ['Coordinate scheduled work across processes.', 'Recover failed events and handle duplicate webhook delivery.', 'Keep campaign monitoring responsive during bursts.'],
    architecture: [{
      title: 'From dataset to qualified lead', caption: 'Sanitized conceptual flow. Event processing feeds both the lead workflow and the dashboard. Redis coordinates work across processes.',
      rows: [['Dataset ingestion'], ['Campaign controls'], ['Scheduled dispatch'], ['AI voice agents'], ['Webhook ingestion'], ['Event processing'], ['MongoDB + Redis', 'Lead qualification'], ['SSE dashboard', 'Lead routing']],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[5,7],[6,8],[7,9]],
    }],
    decisions: [
      { title: 'Coordinate dispatch', text: 'Daily quotas and scheduled batches control how work reaches voice agents. Redis-based distributed locks coordinate competing work. This adds coordination state that operators must consider during recovery.' },
      { title: 'Make callback handling repeatable', text: 'Idempotency and deduplication guard against repeated callbacks. Background processing, retries and dead-letter handling give failed work a recovery path while keeping ingestion separate from downstream processing.' },
      { title: 'Batch what operators see', text: 'After exploring real-time alternatives with AI assistance, I implemented 10-second SSE batches. Coalescing high-frequency changes reduces dashboard churn and database operations at the cost of a short delay in visible progress.' },
    ],
    data: 'The conceptual data model connects campaign datasets, scheduled calls, call outcomes and qualified leads. MongoDB holds application records. Redis supports coordination and distributed locks. Internal schemas and identifiers are private.',
    lifecycle: 'An operator imports a dataset and starts a campaign. A scheduled batch dispatches calls within the daily quota. Agent callbacks enter event processing, where repeated notifications are deduplicated. Outcomes update lead workflows and the next dashboard batch.',
    contributions: ['Built the full-stack campaign management workflow, including ingestion, operator controls and campaign analytics.', 'Implemented dispatch scheduling, quota handling, webhook processing and recovery mechanisms.', 'Implemented SSE monitoring, automated qualification, WhatsApp engagement and intelligent lead routing.'],
    validation: 'The supplied production account gives a dispatch capacity of 100,000+ AI calls per day and observed webhook bursts above 1,000 requests per second. Capacity describes the dispatch envelope. The 10-second interval is a batching decision. Daily utilization, benchmark hardware, test coverage and latency percentiles are unavailable.',
    next: 'A future validation exercise could measure dispatch drift, deduplication under redelivery and dashboard freshness across a controlled burst. Use synthetic events for any public benchmark.',
  },
  {
    slug: 'rm-workbench', title: 'AI-Powered Relationship Manager Workbench',
    subtitle: 'Secure tools for relationship managers', category: 'Applied AI', kind: 'Professional', status: 'Implemented',
    summary: 'One workspace for lead follow-up, controlled access to phone details, telephony, document verification and bank reporting.',
    stack: ['Exotel', 'Google Cloud Storage', 'Gemini', 'Gmail API', 'Pub/Sub'],
    problem: 'Relationship managers need call history, documents and current activity in the same workflow. Phone details require access controls, while incoming bank reports require reconciliation.',
    motivation: 'Bring the information needed for follow-up into a single operational workflow and reduce repetitive document and reporting tasks.',
    requirements: ['Manage leads and initiate Exotel calls.', 'Gate phone-number unmasking with OTP verification. Support recording playback and transcripts.', 'Verify sanction letters with Gemini, reconcile bank MIS and report activity.'],
    constraints: ['Restrict access to sensitive customer details.', 'Coordinate storage, telephony and messaging integrations.', 'Keep operating teams informed through real-time activity monitoring.'],
    architecture: [{
      title: 'Three workbench workflows', caption: 'A conceptual map of user-facing capabilities. The branches group related operations without revealing private service boundaries.',
      rows: [['RM workbench'], ['Lead follow-up', 'Document review', 'Bank reporting'], ['OTP + Exotel', 'Storage + Gemini', 'Gmail + Pub/Sub'], ['Call history', 'Letter verification', 'MIS reconciliation']],
      edges: [[0,1],[0,2],[0,3],[1,4],[2,5],[3,6],[4,7],[5,8],[6,9]],
    }],
    decisions: [
      {title:'Gate sensitive data at access time',text:'OTP-based unmasking adds a deliberate step before viewing a phone number. It introduces friction at the point where a sensitive value would otherwise become visible.'},
      {title:'Bring call context into lead follow-up',text:'Click-to-call, recording playback and transcripts let a manager review the interaction within the workbench. These integrations introduce dependencies on the telephony and storage providers.'},
      {title:'Automate document and reporting workflows',text:'Gemini-assisted verification and bank MIS reconciliation address different tasks. Gmail API and Pub/Sub connect inbound reporting activity with operational workflows.'},
    ],
    data:'Lead records, call recordings, transcripts, sanction letters and bank reports describe the conceptual records in scope. Google Cloud Storage is an integration used by the workbench. Physical tables, retention settings and access policies are private.',
    lifecycle:'A manager opens a lead, completes OTP verification for protected phone details and initiates a call. Recording playback and transcript access support later review. Separate document and bank-report workflows feed operational reporting.',
    contributions:['Implemented lead management, Exotel click-to-call and OTP-protected number access.', 'Integrated recording playback, transcript management and Google Cloud Storage.', 'Built Gemini-powered sanction-letter verification, automated MIS reconciliation, Gmail and Pub/Sub integrations, reporting and activity monitoring.'],
    validation:'Contributions are documented from the engineer’s supplied professional account. Test coverage, retry policies, model evaluation results, workload size and processing latency are unverified.',
    next:'A useful evaluation would check verification disagreements against reviewed sample documents and test repeat delivery of synthetic reporting messages.',
  },
  {
    slug:'digital-lending', title:'AI-Integrated Digital Lending Platform',
    subtitle:'Multi-bank onboarding and eligibility workflows', category:'Fintech', kind:'Professional', status:'Implemented',
    summary:'Financial document extraction, identity workflows and external banking integrations support a customer’s path from onboarding to loan eligibility.',
    stack:['Banking APIs','Credit bureau APIs','Generative AI','WhatsApp','Secure APIs'],
    problem:'Loan eligibility draws on identity information, financial documents and external provider responses. Customers and operations teams need those steps to form a coherent application workflow.',
    motivation:'Simplify onboarding and document processing while connecting the bank and bureau integrations needed for eligibility.',
    requirements:['Support customer onboarding and KYC workflows.', 'Extract information from bank statements using generative AI.', 'Integrate bank and bureau APIs, eligibility workflows and WhatsApp engagement.'],
    constraints:['Protect financial documents and customer information.', 'Coordinate multiple external systems through backend APIs.', 'Keep customer communication connected to application progress.'],
    architecture:[{
      title:'From onboarding to eligibility',caption:'Sanitized capability map. Branches show inputs to eligibility. Bank-specific routing, validation rules and customer information are private.',
      rows:[['Customer onboarding'],['KYC workflow','Bank statements'],['Bank + bureau APIs','AI extraction'],['Loan eligibility'],['Customer engagement']],
      edges:[[0,1],[0,2],[1,3],[2,4],[3,5],[4,5],[5,6]],
    }],
    decisions:[{title:'Separate extraction from eligibility',text:'Generative AI extracts statement information. Eligibility is a separate business workflow that also draws on bank and bureau integrations. This separation makes extraction quality a distinct engineering concern.'},{title:'Integrate providers behind secure APIs',text:'Backend APIs orchestrate financial data processing and third-party interactions. The product gains access to multiple providers while inheriting dependencies on their availability and response formats.'}],
    data:'The conceptual records are applications, KYC evidence, financial documents, extracted statement information and provider responses. The public case study omits production schemas and decision rules.',
    lifecycle:'A customer starts onboarding and completes KYC steps. Statement extraction and banking integrations supply data to eligibility workflows. WhatsApp supports customer engagement during the process.',
    contributions:['Built customer onboarding, KYC and loan eligibility workflows.', 'Implemented generative AI-based statement extraction, financial document processing and secure backend APIs.', 'Integrated banking systems, credit bureaus and WhatsApp-based engagement.'],
    validation:'The source is the engineer’s supplied account. Extraction accuracy, approval rates, provider failure rates, service-level objectives and implementation-level test results are unverified.',
    next:'Possible follow-up work includes evaluating extraction by document format and exercising provider timeouts with synthetic application data.',
  },
  {
    slug:'support-ai',title:'SupportAI',subtitle:'AI Customer Support Automation Engine',category:'Applied AI',kind:'Personal',status:'Planned',
    summary:'A design for tenant-scoped support conversations that ground answers in company documents, authorize tool calls and hand sensitive cases to a human.',
    stack:['Python','FastAPI','Pydantic','SQLAlchemy','Alembic','PostgreSQL','pgvector','Redis','Celery','LangGraph','Gemini','Claude','Next.js'],
    problem:'Repetitive support questions consume operator time. A general-purpose model lacks organization-specific evidence and authority to act on customer records.',
    motivation:'Explore how retrieval, authorization and conversation state can work together in a support product with a clear human escalation path.',
    requirements:['Register organizations, assign roles and configure tenant-specific knowledge and models.', 'Version uploaded PDF, text and authorized web documents. Track parsing, chunking and embedding jobs.', 'Cite retrieved evidence, query permitted business tools, create tickets and hand conversations to support agents.', 'Track resolution, escalation, token use, estimated cost and latency by tenant.'],
    constraints:['Preserve tenant context across reads, retrieval, workers and tool execution.', 'Require human approval for sensitive actions. Treat document text as untrusted input.', 'Bound provider calls, record execution traces and keep ingestion retryable.'],
    architecture:[
      {title:'Proposed system architecture',caption:'A modular monolith would share authorization and tenant context. Celery would move expensive ingestion work outside the interactive request.',rows:[['Chat + admin UI'],['FastAPI modules'],['Conversation agent','Ingestion queue'],['LLM providers','Celery workers'],['Postgres + pgvector']],edges:[[0,1],[1,2],[1,3],[2,4],[3,5],[5,6],[2,6]]},
      {title:'Proposed AI request lifecycle',caption:'The orchestration layer would enforce permissions independently of model output. Retrieval and authorized business actions can both contribute evidence.',rows:[['Tenant + identity'],['Classify intent'],['Scoped retrieval','Tool authorization'],['Cited context','Approval or execute'],['Structured response'],['SSE or escalation']],edges:[[0,1],[1,2],[1,3],[2,4],[3,5],[4,6],[5,6],[6,7]]},
    ],
    decisions:[{title:'Keep tenancy in the request context',text:'FastAPI dependencies would resolve the caller, tenant and role. Repositories would require tenant scope, including vector searches and background jobs. Cross-tenant retrieval tests would cover both ordinary reads and semantic search.'},{title:'Index asynchronously',text:'Celery workers would parse a document version, split it, embed its chunks and update processing status. A stable version and chunk identity would make retrying a failed job safer. A newly uploaded document would become searchable after indexing.'},{title:'Put tools behind policy checks',text:'A LangGraph state machine would classify intent, retrieve context, validate structured model output and request a permitted tool. Sensitive actions would enter an approval state. Low-evidence answers would go to a human support agent.'}],
    data:'The proposed schema separates organizations, memberships, document versions, chunks, conversations, messages, approvals and tickets. PostgreSQL would store relational state and pgvector embeddings. Tenant and version filters would constrain retrieval. Redis would broker tasks and cache tenant-scoped data.',
    lifecycle:'Authenticate the tenant, persist the incoming message, classify intent, retrieve context and construct a grounded prompt. Validate a structured answer or authorize a tool request. Persist the trace, citations and token usage, then stream the response or open a ticket.',
    contributions:['Portfolio design proposal. Implementation, deployment, users and operational results are unverified.'],
    validation:'Planned pytest suites would exercise tenant isolation, approval boundaries, tool authorization and repeat ingestion. A versioned evaluation set would score retrieved evidence, groundedness, relevance, hallucinations and tool correctness. Docker Compose, GitHub Actions and OpenTelemetry are proposed for repeatable runs and tracing.',
    next:'Start with one organization-scoped text ingestion pipeline and a cited answer. Add a second tenant to test isolation before introducing tool execution. Use the first evaluation dataset to compare retrieval quality, cost and response time.',
  },
  {
    slug:'eventflux',title:'EventFlux',subtitle:'High-Throughput Distributed Event Processing Platform',category:'Backend Infrastructure',kind:'Personal',status:'Planned',
    summary:'A proposed event gateway that decouples ingestion from webhook delivery and makes retries, backpressure and failure recovery observable.',
    stack:['Go','Kafka','PostgreSQL','Redis','NGINX','Next.js','SSE','Prometheus','Grafana','OpenTelemetry','k6'],
    problem:'Synchronous event delivery couples a producer’s response time to downstream availability. Slow destinations, duplicated requests and traffic spikes can propagate failures back to the source.',
    motivation:'Study the boundary between accepting an event durably and delivering it successfully under load.',
    requirements:['Authenticate tenants, validate schemas and ingest individual or batched events.', 'Partition work, sign webhook deliveries and persist delivery attempts.', 'Apply retry policies, isolate failed events and support operator-initiated replay.', 'Stream lag, backlog, throughput, latency and failure metrics to an operations dashboard.'],
    constraints:['Aim for at-least-once delivery. Consumers must tolerate duplicate events.', 'Bound concurrency and enforce per-tenant quotas to limit overload.', 'Require explicit human approval for infrastructure modifications.'],
    architecture:[
      {title:'Proposed service topology',caption:'Ingestion and delivery would scale independently. Redis would coordinate quotas. PostgreSQL would hold configuration, event metadata and attempt history.',rows:[['Event producers'],['NGINX'],['Go gateway','Redis quotas'],['Kafka partitions'],['Go workers','PostgreSQL'],['Webhook destinations']],edges:[[0,1],[1,2],[2,3],[2,4],[4,5],[5,6],[5,7]]},
      {title:'Ingestion and acknowledgment',caption:'The intended acknowledgment boundary is a successful Kafka publish under a documented durability configuration.',rows:[['API key + tenant'],['Validate + rate limit'],['Publish by key'],['Broker acknowledgment'],['Return event ID']],edges:[[0,1],[1,2],[2,3],[3,4]]},
      {title:'Partitions and consumer groups',caption:'A partition would have one assigned consumer per group at a time. Additional partitions enable parallel consumers while retaining per-partition ordering.',rows:[['Partitioned topic'],['Partition A','Partition B'],['Consumer A','Consumer B'],['Bounded worker pools']],edges:[[0,1],[0,2],[1,3],[2,4],[3,5],[4,5]]},
      {title:'Delivery failure and recovery',caption:'Each failed attempt would be recorded. Retry policy would determine the next attempt time or move the event to a dead-letter queue for review.',rows:[['Signed delivery'],['Record attempt'],['Delivered','Failure policy'],['Backoff + retry','Dead-letter queue'],['Review + replay']],edges:[[0,1],[1,2],[1,3],[3,4],[3,5],[5,6]]},
      {title:'Horizontal scaling',caption:'The gateway tier would scale with incoming requests. Consumers would scale within partition limits, with bounded worker pools and per-destination concurrency.',rows:[['Load balancer'],['API instance A','API instance B'],['Kafka topic'],['Worker instance A','Worker instance B']],edges:[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5]]},
      {title:'AI-assisted incident investigation',caption:'An AI assistant would correlate sanitized symptoms such as lag, latency and delivery failures. Its proposed causes would be hypotheses for operator review.',rows:[['Metrics + traces','Delivery logs'],['Sanitize + aggregate'],['Incident context'],['LLM hypothesis'],['Human review']],edges:[[0,2],[1,2],[2,3],[3,4],[4,5]]},
    ],
    decisions:[{title:'Acknowledge at a defined durability boundary',text:'A successful gateway response would follow broker acknowledgment. Stronger replication settings can increase latency. Benchmark reports must include acknowledgment and replication settings so readers can interpret the result.'},{title:'Limit work before it overwhelms a destination',text:'Go workers would use bounded channels, timeouts, backpressure and circuit breakers. Redis-backed token buckets would enforce tenant quotas. Queue depth and consumer lag would show when arrival rate exceeds delivery capacity.'},{title:'Preserve delivery history through replay',text:'Persist attempt outcomes with stable event identities. Exponential backoff would spread retries over time. An exhausted retry budget would move work to a dead-letter queue, retaining the context required for review and replay.'}],
    data:'Proposed PostgreSQL records include tenants, schemas, endpoints, subscriptions, events and delivery attempts. Kafka would carry the event stream. Redis would hold coordination and rate-limit state. Idempotency would depend on durable identifiers and atomic state transitions.',
    lifecycle:'Authenticate and validate a request, publish it to a partition and acknowledge ingestion. An assigned consumer would dispatch bounded work. A webhook worker would sign and send the payload, record the attempt, then complete, reschedule or quarantine the delivery.',
    contributions:['Portfolio design proposal. Throughput, durability and delivery behavior remain unverified.'],
    validation:'Proposed targets are 10,000 sustained events/s, 50,000 events/s under stress and p99 acknowledgment below 100 ms. A separate durability experiment would compare acknowledged IDs with recovered records after injected failures. No measured results are available.',
    next:'Run k6 against a documented environment and profile with Go benchmarks, pprof and the race detector. Vary payload size, concurrency, bursts, duplicates, partition count and horizontal scale. Exercise worker crashes, broker, Redis and database outages, slow destinations, timeouts, retry storms and graceful shutdown. Record hardware, replica counts, duration, durability configuration, request and event rates, p50/p95/p99 latency, CPU, memory, errors, delivery success and bottlenecks.',
  },
]
