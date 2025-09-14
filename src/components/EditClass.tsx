'use client';

import React, { useState, useEffect } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Class, ALL_SUBJECTS } from '@/types';
import MultiTag from '@/components/MultiTag';

interface EditClassProps {
  classToEdit: Class;
  onSave: () => void;
  onCancel: () => void;
}

export default function EditClass({ classToEdit, onSave, onCancel }: EditClassProps) {
  const { dispatch } = useSchool();
  const [subjects, setSubjects] = useState<string[]>(classToEdit.subjects);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    setSubjects(classToEdit.subjects);
  }, [classToEdit]);

  const handleSave = () => {
    try {
      dispatch({
        type: 'UPDATE_CLASS',
        payload: {
          ...classToEdit,
          subjects,
        },
      });
      
      setErrorMessage('');
      onSave();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    }
  };

  const handleCancel = () => {
    setSubjects(classToEdit.subjects); // Reset to original
    setErrorMessage('');
    onCancel();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Edit Class: {classToEdit.name}</h2>
        <button
          onClick={handleCancel}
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

      {/* Class Info */}
      <div className="mb-6">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-700">Class Name:</span>
            <span className="ml-2 text-gray-900">{classToEdit.name}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Faculty:</span>
            <span className="ml-2 text-gray-900">{classToEdit.faculty}</span>
          </div>
        </div>
      </div>

      {/* Subject Editor */}
      <div className="mb-6">
        <MultiTag
          label="Class Subjects"
          value={subjects}
          onChange={setSubjects}
          suggestions={ALL_SUBJECTS}
          placeholder="Add subjects for this class..."
        />
        <p className="text-xs text-gray-500 mt-1">
          These subjects will be available for teacher assignments in this class.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleSave}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Save Changes
        </button>
        <button
          onClick={handleCancel}
          className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
        >
          Cancel
        </button>
      </div>

      {/* Subject Changes Preview */}
      {JSON.stringify(subjects) !== JSON.stringify(classToEdit.subjects) && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-yellow-800 text-sm font-medium mb-2">Changes Preview:</p>
          <div className="text-xs space-y-1">
            {subjects.filter(s => !classToEdit.subjects.includes(s)).length > 0 && (
              <div>
                <span className="text-green-700 font-medium">Added: </span>
                <span className="text-green-700">
                  {subjects.filter(s => !classToEdit.subjects.includes(s)).join(', ')}
                </span>
              </div>
            )}
            {classToEdit.subjects.filter(s => !subjects.includes(s)).length > 0 && (
              <div>
                <span className="text-red-700 font-medium">Removed: </span>
                <span className="text-red-700">
                  {classToEdit.subjects.filter(s => !subjects.includes(s)).join(', ')}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
