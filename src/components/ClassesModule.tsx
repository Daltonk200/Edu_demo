'use client';

import React, { useState } from 'react';
import { Faculty, Class } from '@/types';
import ClassList from '@/components/ClassList';
import ClassDetails from '@/components/ClassDetails';
import EditClass from '@/components/EditClass';
import DuplicateClass from '@/components/DuplicateClass';

type ViewMode = 'list' | 'details' | 'edit' | 'duplicate';

export default function ClassesModule() {
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty>('General');
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [classToEdit, setClassToEdit] = useState<Class | null>(null);
  const [classToClone, setClassToClone] = useState<Class | null>(null);

  const faculties: Faculty[] = ['General', 'Art', 'Science', 'Commercial', 'Technical'];

  const handleClassSelect = (classItem: Class) => {
    setSelectedClass(classItem);
    setViewMode('details');
  };

  const handleEditClass = (classItem: Class) => {
    setClassToEdit(classItem);
    setViewMode('edit');
  };

  const handleDuplicateClass = (classItem: Class) => {
    setClassToClone(classItem);
    setViewMode('duplicate');
  };

  const handleBackToList = () => {
    setSelectedClass(null);
    setClassToEdit(null);
    setClassToClone(null);
    setViewMode('list');
  };

  const handleSaveEdit = () => {
    setClassToEdit(null);
    setViewMode('list');
  };

  const handleDuplicateComplete = () => {
    setClassToClone(null);
    setViewMode('list');
  };

  const renderContent = () => {
    switch (viewMode) {
      case 'details':
        return selectedClass ? (
          <ClassDetails
            selectedClass={selectedClass}
            onClose={handleBackToList}
          />
        ) : null;

      case 'edit':
        return classToEdit ? (
          <EditClass
            classToEdit={classToEdit}
            onSave={handleSaveEdit}
            onCancel={handleBackToList}
          />
        ) : null;

      case 'duplicate':
        return classToClone ? (
          <DuplicateClass
            classToClone={classToClone}
            onDuplicate={handleDuplicateComplete}
            onCancel={handleBackToList}
          />
        ) : null;

      default:
        return (
          <ClassList
            selectedFaculty={selectedFaculty}
            onClassSelect={handleClassSelect}
            onEditClass={handleEditClass}
            onDuplicateClass={handleDuplicateClass}
            selectedClass={selectedClass}
          />
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Classes Management</h1>
        
        {viewMode !== 'list' && (
          <button
            onClick={handleBackToList}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            ← Back to Classes
          </button>
        )}
      </div>

      {/* Faculty Filter - Only show in list view */}
      {viewMode === 'list' && (
        <div className="bg-white p-4 rounded-lg shadow-md">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">
              Filter by Faculty:
            </label>
            <select
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value as Faculty)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {faculties.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Main Content */}
      {renderContent()}
    </div>
  );
}
