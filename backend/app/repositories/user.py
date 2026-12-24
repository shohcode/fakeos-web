from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.user import User


async def create_user(
    db: AsyncSession, username: str, email: str, hashed_password: str
) -> User:
    user = User(username=username, email=email, hashed_password=hashed_password)
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user


async def get_user_by_email(db: AsyncSession, email: str) -> User | None:
    query = select(User).where(User.email == email)
    result = await db.execute(query)
    user = result.scalar_one_or_none()
    return user


async def get_user_by_id(db: AsyncSession, user_id: int) -> User | None:
    query = select(User).where(User.id == user_id)
    result = await db.execute(query)
    user_id = result.scalar_one_or_none()
    return user_id


async def update_user(
    db: AsyncSession, user_id: int, username: str | None, email: str | None
) -> User | None:
    user = await get_user_by_id(db, user_id)
    if not user:
        return None
    if username is not None:
        user.username = username

    if email is not None:
        user.email = email
    await db.commit()
    await db.refresh(user)
    return user


async def delete_user(db: AsyncSession, user_id: int) -> bool | None:
    users = await get_user_by_id(db, user_id)
    if not users:
        return None
    await db.delete(users)
    await db.commit()
    return True


async def update_password(
    db: AsyncSession, user_id: int, hashed_password: str
) -> User | None:
    user = await get_user_by_id(db, user_id)
    if not user:
        return None
    user.hashed_password = hashed_password
    await db.commit()
    await db.refresh(user)
    return user
