from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="BigQuery Health & Efficiency Analyzer API",
    description="Backend API providing usage metrics, storage evaluations, and cost analysis for BigQuery projects.",
    version="1.0.0"
)

# Allow CORS for local frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def get_health():
    """Health check endpoint ensuring backend availability."""
    return {"status": "ok"}
