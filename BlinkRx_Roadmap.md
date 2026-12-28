# Roadmap: Frontend → Product / AI Engineer (BlinkRx JD)

**Goal:** turn every item on the resume's "Currently Learning" line into a real skill backed by a GitHub project and an honest resume bullet.

**Pace:** about 12 weeks at 10–12 hours/week (around 1.5 h on weekdays plus a longer weekend session). If you have more time, speed it up; don't skip the projects.

**Theme:** build everything around one domain, a **mini prescription platform ("RxLite")**. You end up with one connected portfolio that clearly matches what BlinkRx does, instead of scattered tutorial code.

> Only use public or synthetic data (openFDA, fake patients). Never real patient data. Being able to say "I designed it so no real PHI is involved" counts in your favour in a healthcare interview.

---

## Overview

| Weeks | Focus | What you build | Skills it covers |
|---|---|---|---|
| 1–2 | Linux, Node.js, Express | RxLite Orders API v1 | Node.js, Linux, REST API design |
| 3–4 | SQL (PostgreSQL / MySQL) | Persist orders, statuses, audit history | MySQL/PostgreSQL, schema design, indexing |
| 5 | Python + FastAPI | Pricing / insurance-check microservice | Python, testing with pytest |
| 6–7 | AWS + Docker | Deploy API + DB + frontend | AWS (EC2/Lambda, RDS, S3, IAM), Linux |
| 8–9 | LLMs, embeddings, vector DB, LangChain | "Ask about your medicine" RAG assistant | LangChain, vector DBs, LLM integration |
| 10 | MCP | RxLite MCP server for Claude | MCP servers, AI tool use |
| 11 | A/B testing | Experiment on the React checkout flow | A/B testing, analytics, React |
| 12 | Polish + interview prep | Resume update, system design, mock interviews | All of the above |

---

## Weeks 1–2: Linux + Node.js + Express

You already have this `node-js` repo with sections 1–3, so keep going here.

**Learn**
- Linux basics: navigating the filesystem, permissions, `ssh`, `grep`, `ps`/`kill`, env vars, `systemd`/`pm2` basics. (Use WSL on Windows: `wsl --install`.)
- Node core: modules, `fs`, `path`, event loop, async/await, streams, error handling.
- Express: routing, middleware, validation (zod), error middleware, JWT auth (you already know the frontend side of token refresh, so now build the server side).

**Build: RxLite Orders API v1**
- `POST /orders`, `GET /orders/:id`, `PATCH /orders/:id/status`
- Order lifecycle: `created → insurance_check → approved → shipped → delivered` (or `rejected`)
- Role-based access: patient, pharmacist, admin. This reuses your Attobahn approval-workflow experience.
- Jest + Supertest tests

**Done when:** the API runs locally on WSL, tests pass, and there's a README with curl examples.

---

## Weeks 3–4: SQL (PostgreSQL, with notes on MySQL)

**Learn**
- SELECT, JOINs, GROUP BY, subqueries, window functions
- Schema design and normalisation, foreign keys, transactions
- Indexes and `EXPLAIN` (this ties in with your performance background)
- Query builder / ORM: Prisma or Knex
- Practice: LeetCode SQL 50, or sqlbolt.com / pgexercises.com

**Build**
- Tables: `patients`, `prescriptions`, `orders`, `order_events` (audit history), `pharmacies`
- Move the API from in-memory storage to Postgres; run status changes in transactions
- Add one report endpoint: "orders stuck in insurance_check for more than 48h" (a real ops problem)

**Done when:** you have migrations plus seed data, and can explain why each index exists.

---

## Week 5: Python + FastAPI

**Learn**
- Python syntax for a JS developer: lists/dicts, comprehensions, typing, venv/pip or `uv`
- FastAPI, Pydantic models, pytest

**Build: Pricing service**
- `POST /price-quote` takes a drug, quantity and an insurance plan (mocked), and returns cash price vs insured copay
- The Node Orders API calls it during `insurance_check`, so you have two services talking to each other
- Optional: pull drug names from the **openFDA** API

**Done when:** pytest passes and Node → Python service calls work locally.

---

## Weeks 6–7: AWS + Docker

**Learn**
- Docker: Dockerfile, docker-compose (API + pricing service + Postgres)
- AWS: IAM (least privilege), EC2 or ECS/Lambda, RDS (Postgres), S3 + CloudFront for the React app, CloudWatch logs
- Set a **billing alarm on day 1** and use the Free Tier

**Build**
- Deploy RxLite: React frontend on S3/CloudFront, Node API on EC2 (or Lambda), Postgres on RDS
- GitHub Actions CI: run tests, then deploy
- Simple React UI: place an order, then track its status (this is where you're strongest)

**Done when:** there's a live URL in the README, plus an architecture diagram.

---

## Weeks 8–9: LLMs, embeddings, vector DB, LangChain

**Learn**
- LLM APIs (Claude / OpenAI): prompting, structured output (JSON), tool calling, streaming
- Embeddings and vector search; **pgvector** (reuses your Postgres) or Chroma/Pinecone
- LangChain (JS or Python): loaders, splitters, retrievers, RAG chains
- Evaluation: build a small test set of questions and check answers for accuracy and grounding

**Build: "Ask about your medicine" assistant**
- Load public drug labels from openFDA, chunk them, embed them, store them in pgvector
- Chat UI in React that answers with **citations** to the label section it used
- Guardrails: refuse dosing or diagnosis advice and point to a pharmacist/doctor, and log every question. Responsible AI in healthcare is listed in the JD, so this is a strong talking point.

**Done when:** it works on the deployed app, and you have an eval script showing an answer-accuracy figure on about 20 questions.

---

## Week 10: MCP (Model Context Protocol)

**Learn**
- What MCP is: tools, resources and prompts exposed to an AI client
- The official TypeScript or Python MCP SDK

**Build: RxLite MCP server**
- Tools: `get_order_status`, `search_drug_label` (reuses the RAG retriever), `list_stuck_orders`
- Connect it to Claude Desktop / Claude Code, and demo "Which orders are stuck in insurance check?" answered from your real database
- Record a short GIF for the README

**Done when:** it's published on GitHub with setup steps and a demo GIF.

---

## Week 11: A/B testing

**Learn**
- Experiment design: hypothesis, primary metric, sample size, statistical significance (basic z-test / chi-square), and why stopping a test early is a mistake
- Feature flags: GrowthBook (open source) or a home-made flag service backed by Postgres
- Event tracking: log `checkout_viewed` / `order_placed` to a table or to PostHog

**Build**
- Two variants of the RxLite checkout (e.g. a price breakdown shown up front vs. collapsed)
- Run simulated traffic, then compute conversion rates and significance in a small Python notebook
- Write a one-page "experiment readout": hypothesis, result, decision

**Done when:** the readout is in the repo. That's what lets you claim "Developed and A/B tested React components" honestly.

---

## Week 12: Polish + interview prep

- **Update the resume:** add a **Projects** section (example bullets below) and move the finished skills out of "Currently Learning" into the main Skills lines
- **System design practice:** "Design a prescription fulfilment pipeline", "Design a refill-reminder system", "Design rate limiting for a pharmacy API"
- **DSA:** 3–4 LeetCode mediums a week on arrays, hashing, graphs, intervals
- **Behavioural:** prepare STAR stories for each of BlinkRx's "Good Giving" values (Execution, Owner, Learning, Feedback). Good material: the token-refresh fix, the hashing research, and leading the animation docs.
- **Mock interviews:** explain RxLite's architecture out loud in 5 minutes

---

## Resume bullets you'll be able to write honestly

Add these under a new **Projects** section once each project is actually done:

- **RxLite: Prescription Order Platform** (Node.js, Express, PostgreSQL, Python/FastAPI, AWS, Docker). Built a multi-service order platform with a role-based approval lifecycle, audit history and a Python pricing service, deployed on AWS (EC2, RDS, S3/CloudFront) with CI/CD.
- **Medication Q&A Assistant** (LangChain, pgvector, Claude API, React). RAG assistant over public FDA drug labels with cited answers and safety guardrails; scored X% accuracy on a 20-question eval set.
- **RxLite MCP Server** (TypeScript, MCP SDK). Exposed order-status and drug-label search as MCP tools, so Claude can answer operational questions from live data.
- **Checkout A/B Experiment** (React, GrowthBook, Python). Designed and analysed an A/B test on checkout price display; reported conversion lift and significance in a written readout.

---

## Weekly checklist

- [ ] Week 1: WSL + Linux basics, Node core
- [ ] Week 2: Express Orders API v1 + tests
- [ ] Week 3: SQL fundamentals + schema
- [ ] Week 4: Postgres integration + report endpoint
- [ ] Week 5: FastAPI pricing service
- [ ] Week 6: Docker + AWS setup (billing alarm!)
- [ ] Week 7: Deploy + CI/CD + React UI
- [ ] Week 8: LLM APIs, embeddings, pgvector
- [ ] Week 9: RAG assistant + eval + guardrails
- [ ] Week 10: MCP server + demo
- [ ] Week 11: A/B test + readout
- [ ] Week 12: Resume update + interview prep

## Free resources

- Node: nodejs.org docs, "The Odin Project – NodeJS" path
- SQL: sqlbolt.com, pgexercises.com, LeetCode SQL 50
- Python: docs.python.org tutorial, FastAPI docs tutorial
- AWS: AWS Skill Builder (free Cloud Practitioner Essentials), AWS Free Tier
- LLMs/RAG: Anthropic docs (tool use, embeddings), LangChain docs (RAG tutorial), DeepLearning.AI short courses
- MCP: modelcontextprotocol.io (quickstart: build a server)
- A/B testing: "Trustworthy Online Controlled Experiments" (Kohavi), GrowthBook docs
