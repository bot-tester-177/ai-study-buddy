"""Chat and Q&A routes"""
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

router = APIRouter(prefix="/chat", tags=["chat"])

class ChatMessage(BaseModel):
    """Chat message"""
    material_id: str
    question: str
    mode: str = "normal"  # "normal", "explain_simple", "harder"
    conversation_history: Optional[list] = None

@router.post("/ask")
async def ask_question(message: ChatMessage):
    """
    Ask questions about uploaded materials
    Supports special modes:
    - normal: Regular Q&A
    - explain_simple: "Explain like I'm failing the class"
    - harder: Generate harder follow-up problems
    """
    return {
        "message": "Chat functionality not yet implemented",
        "material_id": message.material_id,
        "mode": message.mode,
        "question": message.question
    }

@router.post("/explain-simple")
async def explain_simple(message: ChatMessage):
    """
    Explain concept in simple terms when student is struggling
    """
    return {
        "message": "Simple explanation not yet implemented",
        "question": message.question
    }

@router.post("/harder-problems")
async def generate_harder_problems(message: ChatMessage):
    """
    Generate more challenging practice problems
    """
    return {
        "message": "Harder problem generation not yet implemented",
        "material_id": message.material_id
    }
