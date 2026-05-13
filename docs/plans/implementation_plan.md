# Implementation Plan: BigQuery Health & Efficiency Analyzer

## Overview
This plan outlines the structured development of the BigQuery Health & Efficiency Analyzer web application based on the revised four-section specification and the imported Google Stitch UI design. We will implement a React + Vite frontend and a Python + FastAPI backend, following a vertical slicing methodology to build one full feature section at a time. The frontend will adopt the "Sophisticated Technical Noir" design system extracted from the Google Stitch design files.

## User Review Required
> [!IMPORTANT]
> **Design System Integration**: We will base all Tailwind classes, colors (`bg-surface-container-low`, `text-on-surface`, etc.), and typography (Geist, JetBrains Mono) on the downloaded Google Stitch screen (`designs/compute_health_dashboard.html`). 
> **Mock Data vs Live Connection**: Initial development will use high-fidelity mock data endpoints on the backend to simulate BigQuery `INFORMATION_SCHEMA` responses until production SQL queries and service account credentials are provided.

## Open Questions
> [!WARNING]
> - **Baseline Edition**: Which BigQuery Edition (Standard, Enterprise, Enterprise Plus) should be used as the default baseline for reservation cost estimation?
> - **Region Scoping**: Should slot usage analysis be scoped to a specific region, or aggregate across all regions?
> - **Data Access**: Do we assume access to `INFORMATION_SCHEMA.JOBS_BY_ORGANIZATION` or just `JOBS_BY_PROJECT`?

## Architecture Decisions
- **Backend**: FastAPI for a lightweight, high-performance asynchronous API.
- **Frontend**: React + Vite for a responsive, highly interactive client-side app.
- **Styling**: Tailwind CSS matching the Google Stitch design tokens (obsidian teals, custom mint primary `#2dd4bf`, surface containers) to achieve a clinical, precise, and authoritative tool aesthetic.
- **Slicing Strategy**: Vertical slicing to ensure each of the four core health sections is fully functional (database queries/mocks + API endpoint + UI view) before moving to the next.

---

## Proposed Changes & Task List

### Phase 1: Foundation

## Task 1: Project Setup & Design System Foundations
**Description:** Initialize the project structure for both backend and frontend, configure Tailwind CSS with the Google Stitch design tokens, and establish the master layout shell.

**Acceptance criteria:**
- [x] Backend initialized with FastAPI and a running health check endpoint (`/api/health`).
- [x] Frontend initialized using Vite React template, with Tailwind CSS imported and custom colors/typography configured in `index.css`.
- [x] Base Layout component implemented (Sidebar navigation and main stage) replicating the structure and class names from `designs/compute_health_dashboard.html`.

**Verification:**
- [x] Tests pass: `npm test` (frontend) and `pytest` (backend)
- [x] Build succeeds: `npm run build`
- [x] Manual check: Run both dev servers and verify the layout shell renders correctly with the dark mode theme.

**Dependencies:** None

**Files likely touched:**
#### [NEW] [backend/main.py](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/backend/main.py)
#### [NEW] [backend/requirements.txt](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/backend/requirements.txt)
#### [NEW] [frontend/src/App.jsx](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/App.jsx)
#### [NEW] [frontend/src/index.css](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/index.css)
#### [NEW] [frontend/src/components/Layout.jsx](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/components/Layout.jsx)

**Estimated scope:** Medium: 3-5 files

---

### Checkpoint: Foundation
- [x] Backend responds to `/api/health` successfully.
- [x] Frontend layout shell renders using the correct Google Stitch design tokens.
- [x] Review base styling implementation before feature implementation.

---

### Phase 2: Core Features (Vertical Slices)

## Task 2: Compute Health Section
**Description:** Implement the backend endpoint and frontend dashboard for Compute Health, incorporating Total Spend, On-Demand vs Reservation comparisons, and Slot Utilization trends using the imported UI design code.

**Acceptance criteria:**
- [ ] Backend `/api/compute-health` endpoint provides daily/weekly/monthly spend, comparison estimates, and slot usage time-series data.
- [ ] Frontend `ComputeHealthDashboard` component renders the exact KPI cards and chart markup extracted from `designs/compute_health_dashboard.html`.
- [ ] Interactive input fields allow users to adjust discount percentages and immediately recalculate reservation savings.

**Verification:**
- [ ] Tests pass: `pytest -k "compute"`
- [ ] Build succeeds: `npm run build`
- [ ] Manual check: Verify hover states and responsive chart scales behave correctly.

**Dependencies:** Task 1

**Files likely touched:**
#### [MODIFY] [backend/main.py](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/backend/main.py)
#### [NEW] [frontend/src/components/ComputeHealthDashboard.jsx](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/components/ComputeHealthDashboard.jsx)

**Estimated scope:** Medium: 3-5 files

---

## Task 3: Storage Health Section
**Description:** Implement the backend service and frontend interface for evaluating table storage efficiency.

**Acceptance criteria:**
- [ ] Backend `/api/storage-health` endpoint returns table sizes, partitioning status, and clustering status.
- [ ] Frontend table/grid displays optimization recommendations clearly identifying unpartitioned or unclustered large tables.

**Verification:**
- [ ] Tests pass: Verify frontend table sorting and filtering functionality.
- [ ] Build succeeds: `npm run build`

**Dependencies:** Task 1

**Files likely touched:**
#### [MODIFY] [backend/main.py](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/backend/main.py)
#### [NEW] [frontend/src/components/StorageHealthDashboard.jsx](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/components/StorageHealthDashboard.jsx)

**Estimated scope:** Small: 1-2 files

---

## Task 4: Jobs Health Section
**Description:** Implement backend metrics extraction and frontend listing for top costing jobs.

**Acceptance criteria:**
- [ ] Backend `/api/jobs-health` endpoint returns the top expensive jobs along with duration, bytes scanned, slot-hours, actual cost, and estimated reservation cost.
- [ ] Frontend view lists jobs using high-density typography (JetBrains Mono for IDs/metrics) to facilitate rapid root-cause analysis.

**Verification:**
- [ ] Tests pass: Backend unit test validates sorting order by cost.
- [ ] Build succeeds: `npm run build`

**Dependencies:** Task 1

**Files likely touched:**
#### [MODIFY] [backend/main.py](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/backend/main.py)
#### [NEW] [frontend/src/components/JobsHealthDashboard.jsx](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/components/JobsHealthDashboard.jsx)

**Estimated scope:** Small: 1-2 files

---

## Task 5: CUDs Health Section
**Description:** Implement advanced analysis and recommendation UI for Resource and Spend-based Committed Usage Discounts.

**Acceptance criteria:**
- [ ] Backend `/api/cuds-health` endpoint evaluates reservation slot utilization and spend-eligible SKU patterns to calculate the optimal hourly spend commit level.
- [ ] Frontend displays clear commitment recommendations and potential financial savings using highlighted primary teal alert badges.

**Verification:**
- [ ] Tests pass: Verify savings calculations match mathematical models.
- [ ] Build succeeds: `npm run build`

**Dependencies:** Task 1

**Files likely touched:**
#### [MODIFY] [backend/main.py](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/backend/main.py)
#### [NEW] [frontend/src/components/CudsHealthDashboard.jsx](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/components/CudsHealthDashboard.jsx)

**Estimated scope:** Small: 1-2 files

---

### Checkpoint: Core Features
- [ ] All four core sections (Compute, Storage, Jobs, CUDs) are functional end-to-end with high-fidelity mock data.
- [ ] Navigation smoothly transitions between sections.

---

### Phase 3: Polish & Optimization

## Task 6: UX Review & Performance Polish
**Description:** Perform a rigorous review of overall aesthetics, contrast ratios, micro-animations, and client-side performance.

**Acceptance criteria:**
- [ ] All interaction patterns adhere to the "Sophisticated Technical Noir" design aesthetics.
- [ ] Chart rendering is optimized to eliminate layout shifts during route navigation.

**Verification:**
- [ ] Manual check: Validate responsive viewports and complete interactive workflows.

**Dependencies:** Tasks 2, 3, 4, 5

**Files likely touched:**
#### [MODIFY] [frontend/src/index.css](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/index.css)
#### [MODIFY] [frontend/src/App.jsx](file:///Users/ferozmulla/Desktop/smart-coder/DPOptimizer/frontend/src/App.jsx)

**Estimated scope:** Small: 1-2 files

---

### Checkpoint: Complete
- [ ] All acceptance criteria across all tasks met.
- [ ] Implementation walkthrough document updated.
- [ ] Application ready for customer staging evaluation.

---

## Risks and Mitigations
| Risk | Impact | Mitigation |
|------|--------|------------|
| **Complex custom chart UI matching** | Medium | Extract the exact static HTML structure and Tailwind classes from `compute_health_dashboard.html` to ensure absolute consistency before introducing dynamic charting libraries. |
| **SQL query execution latency** | Medium | Design backend endpoints with asynchronous support and cache heavy `INFORMATION_SCHEMA` queries to keep the UI responsive. |

## Verification Plan

### Automated Tests
- Run complete frontend test suite using `npm test`.
- Run backend endpoint test coverage using `pytest`.

### Manual Verification
- Launch both backend and frontend servers locally.
- Verify the sidebar navigation, routing, responsive layout scaling, and correct display of positive/analytical/critical colored states across all four core health sections.
