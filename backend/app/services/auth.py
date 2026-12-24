from fastapi import HTTPException
from sqlalchemy.ext.asyncio.session import AsyncSession
from app.repositories import user as user_repository
from app.schemas.auth import (
    UserLogin,
    UserLoginResponse,
    UserRegister,
    UserResponse,
)
from app.core.security import create_access_token, hash_password, verify_password


async def register_user(db: AsyncSession, user: UserRegister) -> UserResponse:
    if await user_repository.get_user_by_email(db, user.email):
        raise HTTPException(status_code=400, detail="User already exist")
    password_hash = hash_password(user.password)
    new_user = await user_repository.create_user(
        db, user.username, user.email, password_hash
    )

    return new_user


async def login_user(db: AsyncSession, user: UserLogin) -> UserLoginResponse:
    users = await user_repository.get_user_by_email(db, user.email)
    if not users:
        raise HTTPException(status_code=401, detail="User Not Found")
    password = verify_password(user.password, users.hashed_password)
    if not password:
        raise HTTPException(status_code=401, detail="Invalid password")

    user_token = create_access_token(users.id)
    return UserLoginResponse(access_token=user_token, user=users)


async def update_user(
    db: AsyncSession, user_id: int, username: str | None, email: str | None
) -> UserResponse:
    user_update = await user_repository.update_user(db, user_id, username, email)
    if not user_update:
        raise HTTPException(404, detail="Not Found")

    return user_update


async def delete_user(db: AsyncSession, user_id: int) -> dict:
    user_delet = await user_repository.delete_user(db, user_id)
    if not user_delet:
        raise HTTPException(status_code=404, detail="not found")

    return {"message": "User successfully deleted"}


async def change_password(
    db: AsyncSession, user_id: int, old_password: str, new_password: str
) -> UserResponse:
    users_id = await user_repository.get_user_by_id(db, user_id)
    if not users_id:
        raise HTTPException(status_code=404, detail="Not found")

    pasword = verify_password(old_password, users_id.hashed_password)
    if not pasword:
        raise HTTPException(status_code=400, detail="Invalid Password")

    hash_pass = hash_password(new_password)
    new_pass = await user_repository.update_password(db, user_id, hash_pass)

    return new_pass
