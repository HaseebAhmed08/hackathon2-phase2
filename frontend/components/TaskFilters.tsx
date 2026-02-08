// frontend/components/TaskFilters.tsx
// Filtering and sorting controls

'use client';

import React from 'react';

interface TaskFiltersProps {
  filter: 'all' | 'pending' | 'completed';
  sort: 'date-created-asc' | 'date-created-desc' | 'due-date-asc' | 'due-date-desc' | 'priority';
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
  onSortChange: (sort: 'date-created-asc' | 'date-created-desc' | 'due-date-asc' | 'due-date-desc' | 'priority') => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({ 
  filter, 
  sort, 
  onFilterChange, 
  onSortChange 
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Filter by status</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onFilterChange('all')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium ${
              filter === 'all' 
                ? 'bg-blue-100 text-blue-800' 
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => onFilterChange('pending')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium ${
              filter === 'pending' 
                ? 'bg-blue-100 text-blue-800' 
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => onFilterChange('completed')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium ${
              filter === 'completed' 
                ? 'bg-blue-100 text-blue-800' 
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            Completed
          </button>
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Sort by</h3>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as any)}
          className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="date-created-desc">Date Created (Newest First)</option>
          <option value="date-created-asc">Date Created (Oldest First)</option>
          <option value="due-date-desc">Due Date (Soonest First)</option>
          <option value="due-date-asc">Due Date (Latest First)</option>
          <option value="priority">Priority (High to Low)</option>
        </select>
      </div>
    </div>
  );
};