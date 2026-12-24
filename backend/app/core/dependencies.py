from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from fastapi import Depends, HTTPException
from sqlalchemy.ext.asyncio.session import AsyncSession

from app.db.session import get_db

from app.models.user import User

from app.core.security import decode_access_token

from app.repositories.user import get_user_by_id

bearer_scheme = HTTPBearer()


async def get_current_user(
    db: AsyncSession = Depends(get_db),
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
) -> User:
    token = credentials.credentials
    result = decode_access_token(token)
    if not result:
        raise HTTPException(status_code=401, detail="Not Authenticated")
    user_id = result.get("sub")
    user_id = int(user_id)

    user = await get_user_by_id(db, user_id)

    if not user:
        raise HTTPException(status_code=401, detail="Not Authenticated")
    return user
