'use client';

import React, { useState } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Class } from '@/types';

interface DuplicateClassProps {
  classToClone: Class;
  onDuplicate: () => void;
  onCancel: () => void;
}

export default function DuplicateClass({ classToClone, onDuplicate, onCancel }: DuplicateClassProps) {
  const { state, dispatch } = useSchool();
  const [newClassName, setNewClassName] = useState(`${classToClone.name}A`);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleDuplicate = () => {
    setErrorMessage('');
    
    if (!newClassName.trim()) {
      setErrorMessage('Please enter a name for the new class');
      return;
    }

    // Check if class name already exists
    const existingClass = state.classes.find(cls => 
      cls.name.toLowerCase() === newClassName.trim().toLowerCase()
    );
    
    if (existingClass) {
      setErrorMessage('A class with this name already exists');
      return;
    }

    try {
      dispatch({
        type: 'DUPLICATE_CLASS',
        payload: {
          originalClassId: classToClone.id,
          newName: newClassName.trim(),
        },
      });
      
      setErrorMessage('');
      onDuplicate();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    }
  };

  const generateSuggestions = () => {
    const baseName = classToClone.name;
    const suggestions: string[] = [];
    
    // Generate alphabetical suggestions (A, B, C, etc.)
    for (let i = 65; i <= 90; i++) { // A-Z ASCII codes
      const suffix = String.fromCharCode(i);
      const suggestion = `${baseName}${suffix}`;
      
      // Check if this name is already taken
      const exists = state.classes.some(cls => 
        cls.name.toLowerCase() === suggestion.toLowerCase()
      );
      
      if (!exists) {
        suggestions.push(suggestion);
        if (suggestions.length >= 5) break; // Limit to 5 suggestions
      }
    }
    
    return suggestions;
  };

  const suggestions = generateSuggestions();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Duplicate Class: {classToClone.name}</h2>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-700 text-sm">{errorMessage}</p>
        </div>
      )}

      {/* Original Class Info */}
      <div className="mb-6 p-4 bg-gray-50 rounded-md">
        <h3 className="font-medium text-gray-900 mb-2">Original Class Details</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-700">Name:</span>
            <span className="ml-2 text-gray-900">{classToClone.name}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Faculty:</span>
            <span className="ml-2 text-gray-900">{classToClone.faculty}</span>
          </div>
        </div>
        <div className="mt-2">
          <span className="font-medium text-gray-700">Subjects ({classToClone.subjects.length}):</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {classToClone.subjects.map((subject, index) => (
              <span
                key={index}
                className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* New Class Name Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          New Class Name *
        </label>
        <input
          type="text"
          value={newClassName}
          onChange={(e) => setNewClassName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter new class name"
        />
        
        {/* Name Suggestions */}
        {suggestions.length > 0 && (
          <div className="mt-2">
            <p className="text-xs text-gray-500 mb-1">Suggested names:</p>
            <div className="flex flex-wrap gap-1">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setNewClassName(suggestion)}
                  className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded hover:bg-blue-100 focus:outline-none"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* What will be copied */}
      <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-blue-800 text-sm font-medium mb-1">What will be copied:</p>
        <ul className="text-blue-700 text-xs space-y-1">
          <li>✓ Faculty: {classToClone.faculty}</li>
          <li>✓ All {classToClone.subjects.length} subjects</li>
          <li>✗ Students (new class starts empty)</li>
          <li>✗ Teacher assignments (must be reassigned)</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleDuplicate}
          className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          Create Duplicate Class
        </button>
        <button
          onClick={onCancel}
          className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
