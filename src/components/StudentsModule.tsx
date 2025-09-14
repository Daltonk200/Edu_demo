'use client';

import React, { useState } from 'react';
import StudentForm from '@/components/StudentForm';
import StudentTable from '@/components/StudentTable';
import { Student } from '@/types';

export default function StudentsModule() {
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Students Management</h1>
        {editingStudent && (
          <button
            onClick={handleCancelEdit}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Add New Student
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Form */}
        <div>
          <StudentForm 
            editingStudent={editingStudent} 
            onCancel={handleCancelEdit}
          />
        </div>
        
        {/* Student Table */}
        <div className="lg:col-span-1">
          <StudentTable onEditStudent={handleEditStudent} />
        </div>
      </div>
    </div>
  );
}
