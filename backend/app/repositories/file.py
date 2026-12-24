from sqlalchemy import select
from app.models.file import File
from sqlalchemy.ext.asyncio import AsyncSession


async def create_file(
    db: AsyncSession,
    user_id: int,
    name: str,
    file_type: str,
    content: str | None = None,
    parent_id: int | None = None,
) -> File:
    file = File(
        user_id=user_id, name=name, type=file_type, content=content, parent_id=parent_id
    )
    db.add(file)
    await db.commit()
    await db.refresh(file)
    return file


async def get_files(db: AsyncSession, user_id: int) -> list[File]:
    query = select(File).where(File.user_id == user_id)
    result = await db.execute(query)
    file_get = result.scalars().all()
    return file_get


async def get_file_by_id(db: AsyncSession, file_id: int, user_id: int) -> File | None:
    query = select(File).where(File.id == file_id, File.user_id == user_id)
    result = await db.execute(query)
    by_id = result.scalar_one_or_none()
    return by_id


async def rename_file(
    db: AsyncSession, file_id: int, user_id: int, new_name: str
) -> File | None:
    query = select(File).where(File.id == file_id, File.user_id == user_id)
    result = await db.execute(query)
    files = result.scalar_one_or_none()
    if not files:
        return None
    files.name = new_name
    await db.commit()
    await db.refresh(files)
    return files


async def delete_file(db: AsyncSession, file_id: int, user_id: int) -> File | None:
    query = select(File).where(File.id == file_id, File.user_id == user_id)
    result = await db.execute(query)
    files_delete = result.scalar_one_or_none()
    if not files_delete:
        return None
    await db.delete(files_delete)
    await db.commit()
    return files_delete
