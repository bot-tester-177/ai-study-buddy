"""Document upload routes"""
from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
import aiofiles
import os

router = APIRouter(prefix="/upload", tags=["upload"])

@router.post("/documents")
async def upload_documents(files: List[UploadFile] = File(...)):
    """
    Upload course materials (PDFs, slides, etc.)
    """
    uploaded_files = []
    
    for file in files:
        if not file.filename:
            raise HTTPException(status_code=400, detail="File must have a name")
        
        # Save file
        file_path = f"./uploads/{file.filename}"
        os.makedirs("./uploads", exist_ok=True)
        
        async with aiofiles.open(file_path, 'wb') as f:
            contents = await file.read()
            await f.write(contents)
        
        uploaded_files.append({
            "filename": file.filename,
            "size": len(contents),
            "path": file_path
        })
    
    return {
        "message": f"Successfully uploaded {len(uploaded_files)} file(s)",
        "files": uploaded_files
    }
