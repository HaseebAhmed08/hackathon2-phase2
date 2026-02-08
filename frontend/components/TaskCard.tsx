// frontend/components/TaskCard.tsx
// Individual task display component

'use client';

import React, { useState } from 'react';
import { Task } from '../types';
import api from '../lib/api';

interface TaskCardProps {
  task: Task;
  onTaskUpdated: (updatedTask: Task) => void;
  onTaskDeleted: (taskId: string) => void;
  onTaskToggleComplete: (taskId: string, completed: boolean) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onTaskUpdated, 
  onTaskDeleted, 
  onTaskToggleComplete 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [dueDate, setDueDate] = useState(task.dueDate || '');
  const [priority, setPriority] = useState(task.priority);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setLoading(true);
    setError('');
    
    try {
      // In a real app, this would call the API
      // const response = await api.tasks.update(task.userId, task.id, {
      //   title,
      //   description,
      //   dueDate: dueDate || undefined,
      //   priority
      // });
      
      // For demo purposes, simulate the update
      const updatedTask = {
        ...task,
        title,
        description,
        dueDate: dueDate || undefined,
        priority,
        updatedAt: new Date().toISOString()
      };
      
      onTaskUpdated(updatedTask);
      setIsEditing(false);
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    // Reset to original values
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate || '');
    setPriority(task.priority);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setLoading(true);
      
      try {
        // In a real app, this would call the API
        // const response = await api.tasks.delete(task.userId, task.id);
        
        // For demo purposes, simulate the deletion
        onTaskDeleted(task.id);
      } catch (err) {
        setError('Failed to delete task');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleToggleComplete = async () => {
    try {
      // In a real app, this would call the API
      // const response = await api.tasks.toggleComplete(task.userId, task.id, !task.completed);
      
      // For demo purposes, simulate the toggle
      onTaskToggleComplete(task.id, !task.completed);
    } catch (err) {
      setError('Failed to update task status');
      console.error(err);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : 'pending'} rounded-lg border p-4 mb-3 transition-all duration-200`}>
      {isEditing ? (
        <div className="space-y-3">
          {error && <div className="text-red-500 text-sm">{error}</div>}
          
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded mb-2"
            placeholder="Task title"
          />
          
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border rounded mb-2"
            placeholder="Task description"
            rows={3}
          />
          
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="p-2 border rounded"
            />
            
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
              className="p-2 border rounded"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              disabled={loading}
              className="btn btn-primary flex-1"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleCancel}
              className="btn btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start">
            <div className="flex items-start">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={handleToggleComplete}
                className="mt-1 mr-3 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <h3 className={`text-lg font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                  {task.title}
                </h3>
                {task.description && (
                  <p className={`mt-1 text-gray-600 ${task.completed ? 'line-through' : ''}`}>
                    {task.description}
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setIsEditing(true)}
                className="text-blue-600 hover:text-blue-900"
                title="Edit task"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </button>
              
              <button
                onClick={handleDelete}
                className="text-red-600 hover:text-red-900"
                title="Delete task"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            {task.dueDate && (
              <div className="flex items-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Due: {formatDate(task.dueDate)}
              </div>
            )}
            
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} priority
            </div>
            
            <div className="text-gray-500">
              Created: {formatDate(task.createdAt)}
            </div>
          </div>
        </>
      )}
    </div>
  );
};