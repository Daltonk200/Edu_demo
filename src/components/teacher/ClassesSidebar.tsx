'use client';

import React from 'react';
import { TeacherAssignment } from '@/types';

interface ClassesSidebarProps {
  assignments: TeacherAssignment[];
  selectedAssignment: TeacherAssignment | null;
  onAssignmentSelect: (assignment: TeacherAssignment) => void;
}

export default function ClassesSidebar({ 
  assignments, 
  selectedAssignment, 
  onAssignmentSelect 
}: ClassesSidebarProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">My Classes</h2>
        
        {assignments.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">No classes assigned</p>
          </div>
        ) : (
          <div className="space-y-2">
            {assignments.map((assignment, index) => {
              const isSelected = selectedAssignment?.classId === assignment.classId && 
                               selectedAssignment?.subject === assignment.subject;
              
              return (
                <button
                  key={`${assignment.classId}-${assignment.subject}-${index}`}
                  onClick={() => onAssignmentSelect(assignment)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    isSelected
                      ? 'bg-blue-50 border-blue-200 text-blue-900'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="font-medium">{assignment.className}</div>
                  <div className="text-sm text-gray-500 mt-1">
                    → {assignment.subject}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {assignment.faculty} Faculty
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
