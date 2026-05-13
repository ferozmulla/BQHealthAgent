# BigQuery Health & Efficiency Analyzer

## Problem Statement
How might we enable BigQuery Administrators to manage spiky usage and cost creep driven by agentic workflows by providing accurate, insightful analysis and actionable strategies backed by deep SQL queries against metadata and billing exports?

## Recommended Direction
We will build the **Comprehensive Admin Dashboard**. This will be a specialized web application tailored for BigQuery Admins, focusing on high-fidelity charts, metrics, and actionable insights. It will differentiate itself from generic monitoring tools by leveraging deep, accurate SQL analysis of both `INFORMATION_SCHEMA` and billing exports to provide genuine optimization strategies.

## Key Logic: Edition Recommendation
Recommend switching from Enterprise to Standard if:
*   The project is identified as non-production (via user input or keywords like `dev`, `qa`, `nprd`).
*   Slot consumption is consistently at or below 2000 slots.
*   There is no usage of Enterprise-only features like Data Masking or BigQuery ML.

## Key Assumptions to Validate
*   [ ] **Data Access**: The target user has access to both organization-level `INFORMATION_SCHEMA` and billing export tables.
*   [ ] **Query Cost**: We can query job history and billing data efficiently for large organizations without incurring significant analysis costs.
*   [ ] **Pattern Recognition**: We can reliably identify the "spiky" usage patterns typical of agentic workflows and correlate them with cost drivers.

## MVP Scope
*   **In**: Read-only dashboard covering the 6 key health areas (On-demand, Reservations, CUDs, Storage, Compute, Edition) with charts, metrics, and static insight text.
*   **Out**: Automated remediation (e.g., buttons to apply partitioning), real-time alerting (e.g., Slack integration).

## Not Doing (and Why)
*   **Automated Remediation**: Deferred because it requires complex write permissions and higher user trust than appropriate for an MVP.
*   **Push Alerting**: Deferred to focus first on delivering the core analysis UI.

## Open Questions
*   None currently identified.
