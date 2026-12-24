from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio.session import AsyncSession
from app.services import auth as auth_service
from app.schemas.auth import (
    ChangePassword,
    UserLogin,
    UserRegister,
    UserResponse,
    UserUpdate,
)

from app.db.session import get_db
from app.models.user import User

from app.core.dependencies import get_current_user

router = APIRouter()


@router.post("/register")
async def registe_user(user: UserRegister, db: AsyncSession = Depends(get_db)):
    return await auth_service.register_user(db, user)


@router.post("/login")
async def login_user(user: UserLogin, db: AsyncSession = Depends(get_db)):
    return await auth_service.login_user(db, user)


@router.get("/me", response_model=UserResponse)
async def get_user(current_user: User = Depends(get_current_user)):
    return current_user


@router.patch("/me", response_model=UserResponse)
async def update_user(
    users: UserUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await auth_service.update_user(
        db, current_user.id, users.username, users.email
    )


@router.delete("/me")
async def delete_user(
    db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)
):
    return await auth_service.delete_user(db, current_user.id)


@router.post("/change-password")
async def change_password(
    change_pass: ChangePassword,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await auth_service.change_password(
        db,
        current_user.id,
        change_pass.old_password,
        change_pass.new_password,
    )
