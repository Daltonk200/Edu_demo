'use client';

import React, { useState } from 'react';
import TeacherForm from '@/components/TeacherForm';
import TeacherTable from '@/components/TeacherTable';
import { Teacher } from '@/types';

export default function TeachersModule() {
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  const handleEditTeacher = (teacher: Teacher) => {
    setEditingTeacher(teacher);
  };

  const handleCancelEdit = () => {
    setEditingTeacher(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Teachers Management</h1>
        {editingTeacher && (
          <button
            onClick={handleCancelEdit}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Add New Teacher
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Teacher Form */}
        <div>
          <TeacherForm 
            editingTeacher={editingTeacher} 
            onCancel={handleCancelEdit}
          />
        </div>
        
        {/* Teacher Table */}
        <div className="lg:col-span-1">
          <TeacherTable onEditTeacher={handleEditTeacher} />
        </div>
      </div>
    </div>
  );
}
