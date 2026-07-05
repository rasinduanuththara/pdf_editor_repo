from fastapi import APIRouter, UploadFile, File
from fastapi.responses import FileResponse
import fitz
import uuid
import shutil
import os

router = APIRouter()

os.makedirs("uploads", exist_ok=True)
os.makedirs("outputs", exist_ok=True)

@router.post("/merge-pdfs")
async def merge_pdfs(files: list[UploadFile] = File(...)):
    if len(files) < 2:
        return {"error": "Please upload at least 2 PDF files"}

    merged_pdf = fitz.open()

    for file in files:
        temp_path = f"uploads/{uuid.uuid4()}.pdf"

        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        pdf = fitz.open(temp_path)
        merged_pdf.insert_pdf(pdf)
        pdf.close()

    output_path = f"outputs/{uuid.uuid4()}_merged.pdf"

    merged_pdf.save(output_path)
    merged_pdf.close()

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="merged.pdf"
    )