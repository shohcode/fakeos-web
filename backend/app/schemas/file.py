from datetime import datetime
from pydantic import BaseModel, ConfigDict

class FileCreate(BaseModel):
    name:str
    type:str
    content:str | None = None
    parent_id:int | None = None


class FileUpdate(BaseModel):
    name:str | None = None
    content:str | None = None
    parent_id:int | None = None


class FileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id:int
    name:str
    type:str
    content:str | None = None
    parent_id:int | None = None
    user_id:int
    created_at:datetime
    updated_at:datetime