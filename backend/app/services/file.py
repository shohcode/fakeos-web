from app.models.file import File
from app.schemas.file import FileCreate, FileUpdate
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories import file as files_repository


async def create_file(db: AsyncSession, user_id: int, filecreate: FileCreate) -> File:
    file = await files_repository.create_file(
        db,
        user_id,
        filecreate.name,
        filecreate.type,
        filecreate.content,
        filecreate.parent_id,
    )
    return file


async def get_files(db: AsyncSession, user_id: int) -> list[File]:
    return await files_repository.get_files(db, user_id)


async def get_file_by_id(db: AsyncSession, file_id: int, user_id: int) -> File | None:
    return await files_repository.get_file_by_id(db, file_id, user_id)


async def rename_file(
    db: AsyncSession, file_id: int, user_id: int, fileupdate: FileUpdate
) -> File | None:
    if fileupdate.name is None:
        return None
    return await files_repository.rename_file(db, file_id, user_id, fileupdate.name)


async def delete_file(db: AsyncSession, file_id: int, user_id: int) -> File | None:
    return await files_repository.delete_file(db, file_id, user_id)
