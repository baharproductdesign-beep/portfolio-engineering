# Vercel Pro Cost & Usage Monitoring

- **Monthly Budget Ceiling:** `$20/mo` (existing Vercel Pro subscription; `$0` additional spend).
- **Cost Controls Implemented:**
  - `vercel.json` serves 100% static files -> **0 serverless function invocations**, **0 Edge Middleware invocations**, **0 billable AI Gateway/LLM calls**.
  - All AI demos (`chemia-ai-eval`, `finops-forecaster`, `financial-models`) run deterministically in the browser.
- **Pre-Flight Rule:** Before adding any API route, database, or live model inference, check Vercel Dashboard Spend Management (`https://vercel.com/dashboard`) and obtain explicit user approval.
