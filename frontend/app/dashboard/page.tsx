// frontend/app/dashboard/page.tsx
// Dashboard page with task management

'use client';

import React, { useState, useEffect } from 'react';
import { TaskList } from '../../components/TaskList';
import { TaskForm } from '../../components/TaskForm';
import { TaskFilters } from '../../components/TaskFilters';
import { Task } from '../../types';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [sort, setSort] = useState<'date-created-asc' | 'date-created-desc' | 'due-date-asc' | 'due-date-desc' | 'priority'>('date-created-desc');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // In a real app, this would fetch from the API
  useEffect(() => {
    // Simulate fetching tasks
    const fetchTasks = async () => {
      try {
        // This is a simulation - in a real app, we would call the API
        // const response = await api.tasks.getAll(userId);
        // if (response.success) {
        //   setTasks(response.data.tasks);
        // } else {
        //   setError(response.error || 'Failed to fetch tasks');
        // }
        
        // For demo purposes, using mock data
        const mockTasks: Task[] = [
          {
            id: '1',
            userId: 'user1',
            title: 'Complete project proposal',
            description: 'Finish the proposal document and send to stakeholders',
            completed: false,
            dueDate: '2023-12-31',
            priority: 'high',
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2023-01-01T00:00:00Z',
          },
          {
            id: '2',
            userId: 'user1',
            title: 'Buy groceries',
            description: 'Milk, eggs, bread, fruits',
            completed: true,
            dueDate: '2023-12-25',
            priority: 'medium',
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2023-01-01T00:00:00Z',
          },
          {
            id: '3',
            userId: 'user1',
            title: 'Schedule dentist appointment',
            description: 'Call the dental clinic to schedule checkup',
            completed: false,
            dueDate: '2024-01-15',
            priority: 'low',
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2023-01-01T00:00:00Z',
          },
        ];
        
        setTasks(mockTasks);
        setFilteredTasks(mockTasks);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch tasks');
        setLoading(false);
        console.error(err);
      }
    };

    fetchTasks();
  }, []);

  // Apply filtering and sorting
  useEffect(() => {
    let result = [...tasks];

    // Apply filter
    if (filter === 'pending') {
      result = result.filter(task => !task.completed);
    } else if (filter === 'completed') {
      result = result.filter(task => task.completed);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sort) {
        case 'date-created-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'date-created-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'due-date-asc':
          if (!a.dueDate || !b.dueDate) return 0;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        case 'due-date-desc':
          if (!a.dueDate || !b.dueDate) return 0;
          return new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        default:
          return 0;
      }
    });

    setFilteredTasks(result);
  }, [tasks, filter, sort]);

  const handleTaskAdded = (newTask: Task) => {
    setTasks(prev => [newTask, ...prev]);
  };

  const handleTaskUpdated = (updatedTask: Task) => {
    setTasks(prev => prev.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  const handleTaskDeleted = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const handleTaskToggleComplete = (taskId: string, completed: boolean) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, completed } : task
      )
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Task Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your tasks efficiently</p>
      </div>

      <div className="dashboard-grid">
        {/* Left column - Task form and filters */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
            <TaskForm onTaskAdded={handleTaskAdded} />
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Filters</h2>
            <TaskFilters 
              filter={filter} 
              sort={sort} 
              onFilterChange={setFilter} 
              onSortChange={setSort} 
            />
          </div>
        </div>

        {/* Right column - Task list */}
        <div>
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Your Tasks</h2>
              <span className="text-sm text-gray-500">
                {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
              </span>
            </div>
            
            {loading ? (
              <div className="flex justify-center items-center h-32">
                <div className="spinner"></div>
              </div>
            ) : error ? (
              <div className="text-red-500 text-center py-4">{error}</div>
            ) : (
              <TaskList 
                tasks={filteredTasks}
                onTaskUpdated={handleTaskUpdated}
                onTaskDeleted={handleTaskDeleted}
                onTaskToggleComplete={handleTaskToggleComplete}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}