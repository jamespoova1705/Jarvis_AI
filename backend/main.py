from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import psutil
import ollama

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class Query(BaseModel):
    message: str
    model: str

@app.get("/api/health")
def health():
    return {"status": "online"}

@app.get("/api/system")
def get_status():
    return {
        "cpu": psutil.cpu_percent(interval=0.1),
        "ram": psutil.virtual_memory().percent,
        "online": True,
    }

@app.post("/api/chat")
def chat(query: Query):
    try:
        response = ollama.chat(model=query.model, messages=[
            {'role': 'system', 'content': 'You are JARVIS. Respond in a calm, professional, and conversational tone. Avoid using list formats or markdown symbols.'},
            {'role': 'user', 'content': query.message}
        ])
        return {"reply": response['message']['content']}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))