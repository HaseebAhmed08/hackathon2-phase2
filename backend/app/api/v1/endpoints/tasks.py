from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from app.schemas.task import Task as TaskSchema, TaskCreate, TaskUpdate, TaskToggleComplete
from app.models.task import Task
from app.core.database import get_session
from app.core.security import get_current_user
from typing import List

router = APIRouter()


@router.get("/tasks", response_model=List[TaskSchema])
def get_tasks(
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Retrieve all tasks belonging to the current user.
    """
    # Query tasks filtered by user_id to ensure user isolation
    statement = select(Task).where(Task.user_id == current_user_id)
    tasks = session.exec(statement).all()
    return tasks


@router.post("/tasks", response_model=TaskSchema, status_code=status.HTTP_201_CREATED)
def create_task(
    task: TaskCreate,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the current user.
    The user_id is extracted from the JWT token, not from the request body.
    """
    # Create a new task with the user_id from the token
    db_task = Task(
        title=task.title,
        description=task.description,
        completed=task.completed,
        user_id=current_user_id  # Assign user_id from token
    )
    
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task


@router.get("/tasks/{task_id}", response_model=TaskSchema)
def get_task(
    task_id: int,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Retrieve a specific task by ID.
    Ensures the task belongs to the current user.
    """
    # Query for the task with the given ID and belonging to the current user
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    db_task = session.exec(statement).first()
    
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    return db_task


@router.put("/tasks/{task_id}", response_model=TaskSchema)
def update_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update a specific task by ID.
    Ensures the task belongs to the current user.
    """
    # Query for the task with the given ID and belonging to the current user
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    db_task = session.exec(statement).first()
    
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    # Update the task with the provided data
    update_data = task_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_task, field, value)
    
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task


@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    task_id: int,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a specific task by ID.
    Ensures the task belongs to the current user.
    """
    # Query for the task with the given ID and belonging to the current user
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    db_task = session.exec(statement).first()
    
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    session.delete(db_task)
    session.commit()
    return


@router.patch("/tasks/{task_id}/complete", response_model=TaskSchema)
def toggle_task_completion(
    task_id: int,
    task_toggle: TaskToggleComplete,
    current_user_id: str = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a specific task.
    Ensures the task belongs to the current user.
    """
    # Query for the task with the given ID and belonging to the current user
    statement = select(Task).where(Task.id == task_id, Task.user_id == current_user_id)
    db_task = session.exec(statement).first()
    
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to the current user"
        )
    
    # Update the completion status
    db_task.completed = task_toggle.completed
    
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task