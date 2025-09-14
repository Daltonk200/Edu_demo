'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Class } from '@/types';

interface ClassDetailsProps {
  selectedClass: Class;
  onClose: () => void;
}

export default function ClassDetails({ selectedClass, onClose }: ClassDetailsProps) {
  const { getStudentsByClass } = useSchool();
  
  const students = getStudentsByClass(selectedClass.name);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold">{selectedClass.name} - Student List</h2>
          <p className="text-gray-600 text-sm">
            {students.length} students enrolled • {selectedClass.subjects.length} subjects
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Class Subjects */}
      {selectedClass.subjects.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Class Subjects</h3>
          <div className="flex flex-wrap gap-1">
            {selectedClass.subjects.map((subject, index) => (
              <span
                key={index}
                className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full"
              >
                {subject}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Students Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Matricule
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sex
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Parent Contact
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                  <div className="flex flex-col items-center">
                    <div className="text-4xl mb-2">👥</div>
                    <p>No students enrolled in this class yet.</p>
                    <p className="text-sm mt-1">Students will appear here when they register for {selectedClass.name}.</p>
                  </div>
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm font-medium text-gray-900">
                    {student.matricule}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {student.name}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {student.sex}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {student.parentContact}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {students.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 text-center">
          Total: {students.length} student{students.length !== 1 ? 's' : ''} in {selectedClass.name}
        </div>
      )}
    </div>
  );
}
