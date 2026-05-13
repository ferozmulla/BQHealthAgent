# Spec: BigQuery Health & Efficiency Analyzer

## Objective
Develop a web application for BigQuery Customers to monitor their project health, analyze usage efficiency, and optimize costs. The application simplifies monitoring by organizing features into four core sections:
1. **Compute Health**: Focuses on on-demand compute usage and analyzes if reservations are a more cost-effective choice.
2. **Storage Health**: Evaluates if large tables are optimally partitioned and clustered.
3. **Jobs Health**: Monitors job metrics and identifies the top costing jobs.
4. **CUDs Health**: Analyzes reservation spend, slot utilization trends, and recommends optimal commit levels for resource and spend-based Committed Usage Discounts (CUDs).

## Tech Stack
*   **Frontend**: React + Vite
*   **Backend**: Python + FastAPI
*   **Data Source**: BigQuery `INFORMATION_SCHEMA` (specifically `JOBS_BY_*` and storage metadata)

## Commands
*   **Frontend Dev**: `npm run dev` (inside frontend directory)
*   **Backend Dev**: `uvicorn main:app --reload` (inside backend directory)
*   **Frontend Build**: `npm run build`
*   **Backend Setup**: `pip install -r requirements.txt`
*   **Frontend Test**: `npm test`
*   **Backend Test**: `pytest`

## Project Structure
```text
frontend/
  src/
    components/
    App.jsx
  package.json
backend/
  main.py
  requirements.txt
docs/
  ideas/
    bigquery-health-app.md
  specs/
    bigquery-health-app-spec.md (This file)
```

## Code Style
**Frontend (React)**:
```jsx
// Functional components with hooks
export function KpiCard({ title, value }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}
```
**Backend (Python)**:
```python
# Type hints and async def for FastAPI
from fastapi import FastAPI

app = FastAPI()

@app.get("/api/health")
async def get_health():
    return {"status": "ok"}
```

## Testing Strategy
*   **Frontend**: Vitest/React Testing Library for component testing.
*   **Backend**: `pytest` for testing API endpoints and mock BigQuery responses.

## Boundaries
*   **Always**: Use environment variables for credentials.
*   **Always**: Implement the UI based on the design provided by the user (e.g., Google Stitch).
*   **Always**: Use the specific SQL queries provided by the user for `INFORMATION_SCHEMA` and billing data analysis.
*   **Ask first**: Adding new heavy dependencies or changing the BigQuery query frequency/scope.
*   **Never**: Commit GCP service account keys or any secrets to version control.

## Success Criteria
The application must provide concrete answers and insights across its four core sections:

1. **Compute Health**
    *   **Total Spend**: App displays the total spend for an on-demand compute project over a user-specified time period (daily, weekly, or monthly).
    *   **On-Demand vs. Reservation Comparison**: App allows users to input discounts for on-demand and PAYG SKUs, calculating estimated reservation costs and potential savings for a comparable period.
    *   **Slot Utilization Trend**: App calculates and displays per-minute slot utilization trends over time.

2. **Storage Health**
    *   **Table Optimization**: App evaluates large tables and clearly identifies whether they are optimally partitioned and clustered to improve performance and reduce costs.

3. **Jobs Health**
    *   **Top Costing Jobs**: App lists the highest-costing jobs within the project.
    *   **Job Metrics**: Displays key details for each job, including start time, duration, bytes scanned, slot-hours used, actual cost under on-demand pricing, and estimated cost under reservation pricing.

4. **CUDs Health**
    *   **Resource CUDs**: App displays the spend and slot utilization trends of existing reservations, providing clear recommendations on whether the customer can save using BigQuery resource committed usage discounts (CUDs).
    *   **Spend CUDs**: App evaluates spend on SKUs eligible for BigQuery Spend CUDs and recommends the optimal hourly spend level to commit.

## Open Questions
1.  **Baseline Edition**: Which BigQuery Edition (Standard, Enterprise, Enterprise Plus) should be used as the default baseline for reservation cost estimation?
2.  **Region Scoping**: Should slot usage analysis be scoped to a specific region, or aggregate across all regions?
3.  **Data Access**: Do we assume access to `INFORMATION_SCHEMA.JOBS_BY_ORGANIZATION` or just `JOBS_BY_PROJECT`? (Organization level is better for cost analysis across projects).
