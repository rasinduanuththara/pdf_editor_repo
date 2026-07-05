from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers.merge import router as merge_router
from routers.pageManage import router as split_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "PDF Editor API is running"}

app.include_router(merge_router)
app.include_router(split_router)