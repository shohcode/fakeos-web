from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio.session import AsyncSession
from app.services import file as files_service
from app.db.session import get_db

from app.models.user import User

from app.core.dependencies import get_current_user

from app.schemas.file import FileCreate, FileUpdate

router = APIRouter()


@router.post("/files")
async def create_files(
    filecreate: FileCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await files_service.create_file(db, current_user.id, filecreate)


@router.get("/files")
async def get_files(
    db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)
):
    return await files_service.get_files(db, current_user.id)


@router.get("/files/{file_id}")
async def get_file_by_id(
    file_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await files_service.get_file_by_id(db, file_id, current_user.id)


@router.patch("/files/{file_id}")
async def rename_file(
    fileupdate: FileUpdate,
    file_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await files_service.rename_file(db, file_id, current_user.id, fileupdate)


@router.delete("/files/{file_id}")
async def delete_file(
    file_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await files_service.delete_file(db, file_id, current_user.id)
