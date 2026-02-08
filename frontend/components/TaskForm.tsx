// frontend/components/TaskForm.tsx
// Task creation/editing form

'use client';

import React, { useState } from 'react';
import { Task } from '../types';
import api from '../lib/api';

interface TaskFormProps {
  onTaskAdded: (newTask: Task) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onTaskAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateInputs = () => {
    if (!title.trim()) {
      setError('Title is required');
      return false;
    }
    
    if (title.length > 100) {
      setError('Title must be 100 characters or less');
      return false;
    }
    
    if (description.length > 1000) {
      setError('Description must be 1000 characters or less');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateInputs()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      // In a real app, this would call the API
      // const response = await api.tasks.create(userId, {
      //   title: title.trim(),
      //   description: description.trim(),
      //   dueDate: dueDate || undefined,
      //   priority
      // });
      
      // For demo purposes, simulate the creation
      const newTask: Task = {
        id: Math.random().toString(36).substring(2, 9), // Random ID for demo
        userId: 'demo-user-id', // This would come from auth context in real app
        title: title.trim(),
        description: description.trim(),
        completed: false,
        dueDate: dueDate || undefined,
        priority,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      onTaskAdded(newTask);
      
      // Reset form
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
    } catch (err) {
      setError('Failed to create task');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      )}
      
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title *
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input"
          placeholder="What needs to be done?"
          maxLength={100}
        />
      </div>
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input"
          placeholder="Add details..."
          rows={3}
          maxLength={1000}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
            Due Date
          </label>
          <input
            type="date"
            id="dueDate"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="input"
          />
        </div>
        
        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
            className="input"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
      
      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full btn btn-primary flex justify-center items-center"
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              <span className="ml-2">Creating...</span>
            </>
          ) : (
            'Add Task'
          )}
        </button>
      </div>
    </form>
  );
};