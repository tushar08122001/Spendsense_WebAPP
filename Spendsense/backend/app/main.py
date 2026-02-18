from fastapi import FastAPI
from .database import engine
from . import models
from .routers import expense
from .routers import dashboard
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="SpendSense API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # later restrict to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(expense.router, prefix="/api/v1")
app.include_router(dashboard.router, prefix="/api/v1")

