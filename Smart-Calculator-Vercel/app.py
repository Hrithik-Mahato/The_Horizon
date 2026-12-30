"""Web entry point. Run locally with python -m uvicorn app:app --reload."""

from math import isfinite
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ConfigDict

from main import calculate  # Reuse the maths. Importing main.py skips its input() prompts.

app = FastAPI(title="Smart Calculator")
static = Path(__file__).parent / "static"


# 1. The browser asks for the page, then its CSS and JavaScript.
@app.get("/", include_in_schema=False)
def home():
    return FileResponse(static / "index.html")


app.mount("/static", StaticFiles(directory=static), name="static")


# 2. This describes the JSON we expect from the browser.
class Calculation(BaseModel):
    model_config = ConfigDict(strict=True, allow_inf_nan=False)
    a: float
    op: str
    b: float


# 3. FastAPI calls this function for POST requests to this path.
@app.post("/api/calculate")
def calculate_api(data: Calculation):
    try:
        answer = calculate(data.a, data.op, data.b)
    except ValueError as error:
        # For example, main.py raises ValueError when the divisor is zero.
        raise HTTPException(status_code=400, detail=str(error)) from error

    if not isfinite(answer):
        raise HTTPException(status_code=400, detail="Result too large. Try smaller numbers.")

    return {"result": answer}


# Invalid JSON or missing numbers are rejected before calculate_api() runs.
@app.exception_handler(RequestValidationError)
async def invalid_input(request, error):
    return JSONResponse(
        status_code=422,
        content={"detail": "Send two finite numbers (a, b) and an operator (op)."},
    )
