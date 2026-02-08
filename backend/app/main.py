from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoints import tasks
from app.core.config import settings


# Create the FastAPI app
app = FastAPI(title="Todo API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # Expose the authorization header to frontend
    expose_headers=["Access-Control-Allow-Origin"]
)

# Include API routes
app.include_router(tasks.router, prefix="/api", tags=["tasks"])


@app.get("/health")
def health_check():
    return {"status": "healthy", "timestamp": "2023-01-01T10:00:00Z"}