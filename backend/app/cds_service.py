from fastapi import APIRouter
from typing import Dict, Any
from app.llm_engine import analyze_patient_context

router = APIRouter()

@router.get("/cds-services")
async def discovery():
    """
    Discovery Endpoint (Required by CDS Hooks specification)
    Returns a list of all clinical decision support services provided by this server.
    """
    return {
        "services": [
            {
                "hook": "patient-view",
                "title": "LLM Intelligence Service",
                "description": "Generates AI-driven insights and care gap alerts when a patient chart is opened.",
                "id": "llm-patient-view",
                "prefetch": {
                    "patientToGreet": "Patient/{{context.patientId}}"
                }
            }
        ]
    }

@router.post("/cds-services/{service_id}")
async def service_endpoint(service_id: str, payload: Dict[str, Any]):
    """
    Service Endpoint. Evaluates the context and returns cards.
    """
    if service_id != "llm-patient-view":
        return {"cards": []}

    context = payload.get("context", {})
    patient_id = context.get("patientId", "Unknown")

    # Pass the context to the LLM Intelligence Engine
    cards = analyze_patient_context(patient_id, payload.get("prefetch", {}))

    return {"cards": cards}
