# Sanitized project inventory

Selection prioritizes production scope, reliability and demonstrated product workflows. AI calling ranks first for coordinated dispatch and burst handling, the workbench second for secure multi-system workflows and lending third for orchestration. The two personal designs follow completed professional work. Ledgr and FinPulse lack verified local implementations. Additional internal tools were reviewed privately and have no approved public case studies. Repository-level participation is user-confirmed. Feature attribution below follows the supplied professional account.

## AI Calling and Lead Qualification Platform

**Implemented · Professional · Distributed Systems**

A production campaign platform that schedules AI calls, processes bursts of voice-agent webhooks and streams campaign progress to operators.

A single campaign connects a spreadsheet, an outbound schedule and a stream of asynchronous callbacks. A burst of callbacks can repeat a status change or overwhelm a dashboard with work it cannot display. Give operators control over dispatch while keeping lead qualification, routing and campaign reporting in step with call outcomes.

**Stack** — React, Node.js, Express, MongoDB, Redis, SSE.

### Feature scope

- Implemented — Import Excel and CSV datasets and enforce daily dispatch quotas.
- Implemented — Start, pause and stop campaigns. Schedule batches for AI voice agents.
- Implemented — Process outcomes, qualify leads, route follow-ups and support WhatsApp engagement.

### Architecture and operating requirements

An operator imports a dataset and starts a campaign. A scheduled batch dispatches calls within the daily quota. Agent callbacks enter event processing, where repeated notifications are deduplicated. Outcomes update lead workflows and the next dashboard batch.

The conceptual data model connects campaign datasets, scheduled calls, call outcomes and qualified leads. MongoDB holds application records. Redis supports coordination and distributed locks. Internal schemas and identifiers are private.

- Coordinate scheduled work across processes.
- Recover failed events and handle duplicate webhook delivery.
- Keep campaign monitoring responsive during bursts.

**Coordinate dispatch** — Daily quotas and scheduled batches control how work reaches voice agents. Redis-based distributed locks coordinate competing work. This adds coordination state that operators must consider during recovery.

**Make callback handling repeatable** — Idempotency and deduplication guard against repeated callbacks. Background processing, retries and dead-letter handling give failed work a recovery path while keeping ingestion separate from downstream processing.

**Batch what operators see** — After exploring real-time alternatives with AI assistance, I implemented 10-second SSE batches. Coalescing high-frequency changes reduces dashboard churn and database operations at the cost of a short delay in visible progress.

### Attribution, verification and next steps

Built the full-stack campaign management workflow, including ingestion, operator controls and campaign analytics. Implemented dispatch scheduling, quota handling, webhook processing and recovery mechanisms. Implemented SSE monitoring, automated qualification, WhatsApp engagement and intelligent lead routing.

The supplied production account gives a dispatch capacity of 100,000+ AI calls per day and observed webhook bursts above 1,000 requests per second. Capacity describes the dispatch envelope. The 10-second interval is a batching decision. Daily utilization, benchmark hardware, test coverage and latency percentiles are unavailable.

A future validation exercise could measure dispatch drift, deduplication under redelivery and dashboard freshness across a controlled burst. Use synthetic events for any public benchmark.

## AI-Powered Relationship Manager Workbench

**Implemented · Professional · Applied AI**

One workspace for lead follow-up, controlled access to phone details, telephony, document verification and bank reporting.

Relationship managers need call history, documents and current activity in the same workflow. Phone details require access controls, while incoming bank reports require reconciliation. Bring the information needed for follow-up into a single operational workflow and reduce repetitive document and reporting tasks.

**Stack** — Exotel, Google Cloud Storage, Gemini, Gmail API, Pub/Sub.

### Feature scope

- Implemented — Manage leads and initiate Exotel calls.
- Implemented — Gate phone-number unmasking with OTP verification. Support recording playback and transcripts.
- Implemented — Verify sanction letters with Gemini, reconcile bank MIS and report activity.

### Architecture and operating requirements

A manager opens a lead, completes OTP verification for protected phone details and initiates a call. Recording playback and transcript access support later review. Separate document and bank-report workflows feed operational reporting.

Lead records, call recordings, transcripts, sanction letters and bank reports describe the conceptual records in scope. Google Cloud Storage is an integration used by the workbench. Physical tables, retention settings and access policies are private.

- Restrict access to sensitive customer details.
- Coordinate storage, telephony and messaging integrations.
- Keep operating teams informed through real-time activity monitoring.

**Gate sensitive data at access time** — OTP-based unmasking adds a deliberate step before viewing a phone number. It introduces friction at the point where a sensitive value would otherwise become visible.

**Bring call context into lead follow-up** — Click-to-call, recording playback and transcripts let a manager review the interaction within the workbench. These integrations introduce dependencies on the telephony and storage providers.

**Automate document and reporting workflows** — Gemini-assisted verification and bank MIS reconciliation address different tasks. Gmail API and Pub/Sub connect inbound reporting activity with operational workflows.

### Attribution, verification and next steps

Implemented lead management, Exotel click-to-call and OTP-protected number access. Integrated recording playback, transcript management and Google Cloud Storage. Built Gemini-powered sanction-letter verification, automated MIS reconciliation, Gmail and Pub/Sub integrations, reporting and activity monitoring.

Contributions are documented from the engineer’s supplied professional account. Test coverage, retry policies, model evaluation results, workload size and processing latency are unverified.

A useful evaluation would check verification disagreements against reviewed sample documents and test repeat delivery of synthetic reporting messages.

## AI-Integrated Digital Lending Platform

**Implemented · Professional · Fintech**

Financial document extraction, identity workflows and external banking integrations support a customer’s path from onboarding to loan eligibility.

Loan eligibility draws on identity information, financial documents and external provider responses. Customers and operations teams need those steps to form a coherent application workflow. Simplify onboarding and document processing while connecting the bank and bureau integrations needed for eligibility.

**Stack** — Banking APIs, Credit bureau APIs, Generative AI, WhatsApp, Secure APIs.

### Feature scope

- Implemented — Support customer onboarding and KYC workflows.
- Implemented — Extract information from bank statements using generative AI.
- Implemented — Integrate bank and bureau APIs, eligibility workflows and WhatsApp engagement.

### Architecture and operating requirements

A customer starts onboarding and completes KYC steps. Statement extraction and banking integrations supply data to eligibility workflows. WhatsApp supports customer engagement during the process.

The conceptual records are applications, KYC evidence, financial documents, extracted statement information and provider responses. The public case study omits production schemas and decision rules.

- Protect financial documents and customer information.
- Coordinate multiple external systems through backend APIs.
- Keep customer communication connected to application progress.

**Separate extraction from eligibility** — Generative AI extracts statement information. Eligibility is a separate business workflow that also draws on bank and bureau integrations. This separation makes extraction quality a distinct engineering concern.

**Integrate providers behind secure APIs** — Backend APIs orchestrate financial data processing and third-party interactions. The product gains access to multiple providers while inheriting dependencies on their availability and response formats.

### Attribution, verification and next steps

Built customer onboarding, KYC and loan eligibility workflows. Implemented generative AI-based statement extraction, financial document processing and secure backend APIs. Integrated banking systems, credit bureaus and WhatsApp-based engagement.

The source is the engineer’s supplied account. Extraction accuracy, approval rates, provider failure rates, service-level objectives and implementation-level test results are unverified.

Possible follow-up work includes evaluating extraction by document format and exercising provider timeouts with synthetic application data.

## SupportAI

**Planned · Personal · Applied AI**

A design for tenant-scoped support conversations that ground answers in company documents, authorize tool calls and hand sensitive cases to a human.

Repetitive support questions consume operator time. A general-purpose model lacks organization-specific evidence and authority to act on customer records. Explore how retrieval, authorization and conversation state can work together in a support product with a clear human escalation path.

**Stack** — Python, FastAPI, Pydantic, SQLAlchemy, Alembic, PostgreSQL, pgvector, Redis, Celery, LangGraph, Gemini, Claude, Next.js.

### Feature scope

- Planned — Register organizations, assign roles and configure tenant-specific knowledge and models.
- Planned — Version uploaded PDF, text and authorized web documents. Track parsing, chunking and embedding jobs.
- Planned — Cite retrieved evidence, query permitted business tools, create tickets and hand conversations to support agents.
- Planned — Track resolution, escalation, token use, estimated cost and latency by tenant.

### Architecture and operating requirements

Authenticate the tenant, persist the incoming message, classify intent, retrieve context and construct a grounded prompt. Validate a structured answer or authorize a tool request. Persist the trace, citations and token usage, then stream the response or open a ticket.

The proposed schema separates organizations, memberships, document versions, chunks, conversations, messages, approvals and tickets. PostgreSQL would store relational state and pgvector embeddings. Tenant and version filters would constrain retrieval. Redis would broker tasks and cache tenant-scoped data.

- Preserve tenant context across reads, retrieval, workers and tool execution.
- Require human approval for sensitive actions. Treat document text as untrusted input.
- Bound provider calls, record execution traces and keep ingestion retryable.

**Keep tenancy in the request context** — FastAPI dependencies would resolve the caller, tenant and role. Repositories would require tenant scope, including vector searches and background jobs. Cross-tenant retrieval tests would cover both ordinary reads and semantic search.

**Index asynchronously** — Celery workers would parse a document version, split it, embed its chunks and update processing status. A stable version and chunk identity would make retrying a failed job safer. A newly uploaded document would become searchable after indexing.

**Put tools behind policy checks** — A LangGraph state machine would classify intent, retrieve context, validate structured model output and request a permitted tool. Sensitive actions would enter an approval state. Low-evidence answers would go to a human support agent.

### Attribution, verification and next steps

Portfolio design proposal. Implementation, deployment, users and operational results are unverified.

Planned pytest suites would exercise tenant isolation, approval boundaries, tool authorization and repeat ingestion. A versioned evaluation set would score retrieved evidence, groundedness, relevance, hallucinations and tool correctness. Docker Compose, GitHub Actions and OpenTelemetry are proposed for repeatable runs and tracing.

Start with one organization-scoped text ingestion pipeline and a cited answer. Add a second tenant to test isolation before introducing tool execution. Use the first evaluation dataset to compare retrieval quality, cost and response time.

## EventFlux

**Planned · Personal · Backend Infrastructure**

A proposed event gateway that decouples ingestion from webhook delivery and makes retries, backpressure and failure recovery observable.

Synchronous event delivery couples a producer’s response time to downstream availability. Slow destinations, duplicated requests and traffic spikes can propagate failures back to the source. Study the boundary between accepting an event durably and delivering it successfully under load.

**Stack** — Go, Kafka, PostgreSQL, Redis, NGINX, Next.js, SSE, Prometheus, Grafana, OpenTelemetry, k6.

### Feature scope

- Planned — Authenticate tenants, validate schemas and ingest individual or batched events.
- Planned — Partition work, sign webhook deliveries and persist delivery attempts.
- Planned — Apply retry policies, isolate failed events and support operator-initiated replay.
- Planned — Stream lag, backlog, throughput, latency and failure metrics to an operations dashboard.

### Architecture and operating requirements

Authenticate and validate a request, publish it to a partition and acknowledge ingestion. An assigned consumer would dispatch bounded work. A webhook worker would sign and send the payload, record the attempt, then complete, reschedule or quarantine the delivery.

Proposed PostgreSQL records include tenants, schemas, endpoints, subscriptions, events and delivery attempts. Kafka would carry the event stream. Redis would hold coordination and rate-limit state. Idempotency would depend on durable identifiers and atomic state transitions.

- Aim for at-least-once delivery. Consumers must tolerate duplicate events.
- Bound concurrency and enforce per-tenant quotas to limit overload.
- Require explicit human approval for infrastructure modifications.

**Acknowledge at a defined durability boundary** — A successful gateway response would follow broker acknowledgment. Stronger replication settings can increase latency. Benchmark reports must include acknowledgment and replication settings so readers can interpret the result.

**Limit work before it overwhelms a destination** — Go workers would use bounded channels, timeouts, backpressure and circuit breakers. Redis-backed token buckets would enforce tenant quotas. Queue depth and consumer lag would show when arrival rate exceeds delivery capacity.

**Preserve delivery history through replay** — Persist attempt outcomes with stable event identities. Exponential backoff would spread retries over time. An exhausted retry budget would move work to a dead-letter queue, retaining the context required for review and replay.

### Attribution, verification and next steps

Portfolio design proposal. Throughput, durability and delivery behavior remain unverified.

Proposed targets are 10,000 sustained events/s, 50,000 events/s under stress and p99 acknowledgment below 100 ms. A separate durability experiment would compare acknowledged IDs with recovered records after injected failures. No measured results are available.

Run k6 against a documented environment and profile with Go benchmarks, pprof and the race detector. Vary payload size, concurrency, bursts, duplicates, partition count and horizontal scale. Exercise worker crashes, broker, Redis and database outages, slow destinations, timeouts, retry storms and graceful shutdown. Record hardware, replica counts, duration, durability configuration, request and event rates, p50/p95/p99 latency, CPU, memory, errors, delivery success and bottlenecks.

Professional deployment is user-reported for the calling platform. Public deployment status for the workbench and lending platform is unverified. Both personal projects are planned. No partial implementation was identified for an advertised personal capability.
