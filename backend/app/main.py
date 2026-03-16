from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.cds_service import router as cds_router

app = FastAPI(
    title="P08 CDS Hooks + LLM Engine",
    description="Intelligent Clinical Decision Support using CDS Hooks standard."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(cds_router)

@app.get("/health")
def health():
    return {"status": "ok"}
