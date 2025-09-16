'use client';

import React, { useState, useEffect } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Faculty, Sex, Student } from '@/types';

interface StudentFormProps {
  editingStudent?: Student | null;
  onCancel?: () => void;
}

export default function StudentForm({ editingStudent, onCancel }: StudentFormProps) {
  const { state, dispatch } = useSchool();
  const [formData, setFormData] = useState({
    name: '',
    sex: 'Male' as Sex,
    parentContact: '',
    faculty: 'General' as Faculty,
    class: '',
  });

  // Update available classes when faculty changes
  const [availableClasses, setAvailableClasses] = useState<string[]>([]);

  useEffect(() => {
    // Get classes for the selected faculty from global state (includes duplicated classes)
    const classesForFaculty = state.classes
      .filter(cls => cls.faculty === formData.faculty)
      .map(cls => cls.name);
    setAvailableClasses(classesForFaculty);
    
    // Reset class selection when faculty changes and current class is not available
    if (!classesForFaculty.includes(formData.class)) {
      setFormData(prev => ({ ...prev, class: '' }));
    }
  }, [formData.faculty, formData.class, state.classes]);

  // Pre-fill form when editing
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        sex: editingStudent.sex,
        parentContact: editingStudent.parentContact,
        faculty: editingStudent.faculty,
        class: editingStudent.class,
      });
    }
  }, [editingStudent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.parentContact || !formData.class) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingStudent) {
      dispatch({
        type: 'UPDATE_STUDENT',
        payload: {
          ...editingStudent,
          ...formData,
        },
      });
    } else {
      dispatch({
        type: 'ADD_STUDENT',
        payload: formData,
      });
    }

    // Reset form
    setFormData({
      name: '',
      sex: 'Male',
      parentContact: '',
      faculty: 'General',
      class: '',
    });

    if (onCancel) onCancel();
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      sex: 'Male',
      parentContact: '',
      faculty: 'General',
      class: '',
    });
    if (onCancel) onCancel();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">
        {editingStudent ? 'Edit Student' : 'Register New Student'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Student Name *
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
            Sex *
          </label>
          <select
            value={formData.sex}
            onChange={(e) => setFormData(prev => ({ ...prev, sex: e.target.value as Sex }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Parent Contact *
          </label>
          <input
            type="text"
            value={formData.parentContact}
            onChange={(e) => setFormData(prev => ({ ...prev, parentContact: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Faculty *
          </label>
          <select
            value={formData.faculty}
            onChange={(e) => setFormData(prev => ({ ...prev, faculty: e.target.value as Faculty }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="General">General</option>
            <option value="Art">Art</option>
            <option value="Science">Science</option>
            <option value="Commercial">Commercial</option>
            <option value="Technical">Technical</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Class *
          </label>
          <select
            value={formData.class}
            onChange={(e) => setFormData(prev => ({ ...prev, class: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select a class</option>
            {availableClasses.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {editingStudent ? 'Update Student' : 'Register Student'}
          </button>
          
          {(editingStudent || onCancel) && (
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
