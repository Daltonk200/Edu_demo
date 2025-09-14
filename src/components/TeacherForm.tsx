'use client';

import React, { useState, useEffect } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Teacher, ALL_SUBJECTS } from '@/types';
import TagInput from '@/components/TagInput';
import RepeaterGroup from '@/components/RepeaterGroup';

interface TeacherFormProps {
  editingTeacher?: Teacher | null;
  onCancel?: () => void;
}

export default function TeacherForm({ editingTeacher, onCancel }: TeacherFormProps) {
  const { state, dispatch } = useSchool();
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    salary: '',
    subjects: [] as string[],
    assignments: [] as { classId: string; subject: string }[],
  });
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Pre-fill form when editing
  useEffect(() => {
    if (editingTeacher) {
      setFormData({
        name: editingTeacher.name,
        contact: editingTeacher.contact,
        salary: editingTeacher.salary,
        subjects: editingTeacher.subjects,
        assignments: editingTeacher.assignments,
      });
    }
  }, [editingTeacher]);

  // Prepare class options for the repeater
  const classOptions = state.classes.map(cls => ({
    id: cls.id,
    name: cls.name
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(''); // Clear previous errors
    
    if (!formData.name || !formData.contact || !formData.salary) {
      setErrorMessage('Please fill in all required fields');
      return;
    }

    if (formData.subjects.length === 0) {
      setErrorMessage('Please select at least one subject');
      return;
    }

    // Validate assignments
    const invalidAssignments = formData.assignments.filter(
      assignment => !assignment.classId || !assignment.subject
    );
    
    if (invalidAssignments.length > 0) {
      setErrorMessage('Please complete all class-subject assignments or remove incomplete ones');
      return;
    }

    try {
      if (editingTeacher) {
        dispatch({
          type: 'UPDATE_TEACHER',
          payload: {
            ...editingTeacher,
            ...formData,
          },
        });
      } else {
        dispatch({
          type: 'ADD_TEACHER',
          payload: formData,
        });
      }

      // Reset form
      setFormData({
        name: '',
        contact: '',
        salary: '',
        subjects: [],
        assignments: [],
      });
      setErrorMessage('');

      if (onCancel) onCancel();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      contact: '',
      salary: '',
      subjects: [],
      assignments: [],
    });
    setErrorMessage('');
    if (onCancel) onCancel();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">
        {editingTeacher ? 'Edit Teacher' : 'Register New Teacher'}
      </h2>
      
      {/* Error Message */}
      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-700 text-sm">{errorMessage}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teacher Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact *
            </label>
            <input
              type="text"
              value={formData.contact}
              onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Salary *
          </label>
          <input
            type="text"
            value={formData.salary}
            onChange={(e) => setFormData(prev => ({ ...prev, salary: e.target.value }))}
            placeholder="e.g., 50,000 XAF"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Subjects TagInput */}
        <TagInput
          label="Subjects Taught *"
          value={formData.subjects}
          onChange={(subjects) => setFormData(prev => ({ ...prev, subjects }))}
          suggestions={ALL_SUBJECTS}
          placeholder="Select or type subjects..."
        />

        {/* Class-Subject Assignments */}
        <RepeaterGroup
          assignments={formData.assignments}
          onChange={(assignments) => setFormData(prev => ({ ...prev, assignments }))}
          availableClasses={classOptions}
          availableSubjects={formData.subjects}
          excludeTeacherId={editingTeacher?.id}
        />

        <div className="flex space-x-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {editingTeacher ? 'Update Teacher' : 'Register Teacher'}
          </button>
          
          {(editingTeacher || onCancel) && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
