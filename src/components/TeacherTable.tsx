'use client';

import React, { useState, useMemo } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Teacher } from '@/types';

interface TeacherTableProps {
  onEditTeacher: (teacher: Teacher) => void;
}

export default function TeacherTable({ onEditTeacher }: TeacherTableProps) {
  const { state, dispatch } = useSchool();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter teachers based on search term
  const filteredTeachers = useMemo(() => {
    if (!searchTerm) return state.teachers;
    
    return state.teachers.filter(teacher =>
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.matricule.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.subjects.some(subject => 
        subject.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      teacher.assignments.some(assignment => {
        const className = state.classes.find(cls => cls.id === assignment.classId)?.name || '';
        return className.toLowerCase().includes(searchTerm.toLowerCase()) ||
               assignment.subject.toLowerCase().includes(searchTerm.toLowerCase());
      })
    );
  }, [state.teachers, state.classes, searchTerm]);

  const handleDeleteTeacher = (teacherId: string) => {
    if (confirm('Are you sure you want to delete this teacher?')) {
      dispatch({ type: 'DELETE_TEACHER', payload: teacherId });
    }
  };

  const formatAssignments = (teacher: Teacher) => {
    return teacher.assignments.map(assignment => {
      const className = state.classes.find(cls => cls.id === assignment.classId)?.name || 'Unknown Class';
      return `${className}: ${assignment.subject}`;
    }).join(', ') || 'No assignments';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Teacher List</h2>
        <div className="text-sm text-gray-600">
          Total: {filteredTeachers.length} teachers
        </div>
      </div>
      
      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search teachers by name, matricule, contact, subjects, or assignments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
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
                Contact
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Salary
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Subjects
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Assignments
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTeachers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                  {searchTerm ? 'No teachers found matching your search.' : 'No teachers registered yet.'}
                </td>
              </tr>
            ) : (
              filteredTeachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm font-medium text-gray-900">
                    {teacher.matricule}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {teacher.name}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {teacher.contact}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    {teacher.salary}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900">
                    <div className="flex flex-wrap gap-1">
                      {teacher.subjects.slice(0, 3).map((subject, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                        >
                          {subject}
                        </span>
                      ))}
                      {teacher.subjects.length > 3 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +{teacher.subjects.length - 3} more
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-900 max-w-xs">
                    <div className="truncate" title={formatAssignments(teacher)}>
                      {formatAssignments(teacher)}
                    </div>
                  </td>
                  <td className="px-4 py-2 text-sm font-medium space-x-2">
                    <button
                      onClick={() => onEditTeacher(teacher)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTeacher(teacher.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
