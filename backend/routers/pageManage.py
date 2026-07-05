from fastapi import APIRouter, UploadFile, File, Form
from fastapi.responses import FileResponse
import fitz
import uuid
import shutil
import os
import json

router = APIRouter()

os.makedirs("uploads", exist_ok=True)
os.makedirs("outputs", exist_ok=True)


@router.post("/extract-pages")
async def extract_pages(
    file: UploadFile = File(...),
    selected_pages: str = Form(...)
):
    pages = json.loads(selected_pages)

    temp_path = f"uploads/{uuid.uuid4()}.pdf"

    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    pdf = fitz.open(temp_path)
    output_pdf = fitz.open()

    for page_number in pages:
        output_pdf.insert_pdf(
            pdf,
            from_page=page_number - 1,
            to_page=page_number - 1
        )

    output_path = f"outputs/{uuid.uuid4()}_extracted.pdf"
    output_pdf.save(output_path)

    pdf.close()
    output_pdf.close()

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="extracted_pages.pdf"
    )


@router.post("/delete-pages")
async def delete_pages(
    file: UploadFile = File(...),
    selected_pages: str = Form(...)
):
    pages_to_delete = json.loads(selected_pages)

    temp_path = f"uploads/{uuid.uuid4()}.pdf"

    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    pdf = fitz.open(temp_path)
    output_pdf = fitz.open()

    for page_index in range(len(pdf)):
        page_number = page_index + 1

        if page_number not in pages_to_delete:
            output_pdf.insert_pdf(
                pdf,
                from_page=page_index,
                to_page=page_index
            )

    output_path = f"outputs/{uuid.uuid4()}_deleted.pdf"
    output_pdf.save(output_path)

    pdf.close()
    output_pdf.close()

    return FileResponse(
        output_path,
        media_type="application/pdf",
        filename="deleted_pages.pdf"
    )