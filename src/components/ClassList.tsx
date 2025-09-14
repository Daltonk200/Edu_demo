'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';
import { Faculty, Class } from '@/types';

interface ClassListProps {
  selectedFaculty: Faculty;
  onClassSelect: (classItem: Class) => void;
  onEditClass: (classItem: Class) => void;
  onDuplicateClass: (classItem: Class) => void;
  selectedClass?: Class | null;
}

export default function ClassList({ 
  selectedFaculty, 
  onClassSelect, 
  onEditClass, 
  onDuplicateClass,
  selectedClass 
}: ClassListProps) {
  const { state, getStudentsByClass } = useSchool();

  // Filter classes by selected faculty
  const facultyClasses = state.classes.filter(cls => cls.faculty === selectedFaculty);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          {selectedFaculty} Classes ({facultyClasses.length})
        </h2>
      </div>

      {facultyClasses.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">📚</div>
          <p>No classes found for {selectedFaculty} faculty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {facultyClasses.map((classItem) => {
            const studentCount = getStudentsByClass(classItem.name).length;
            const isSelected = selectedClass?.id === classItem.id;
            
            return (
              <div
                key={classItem.id}
                className={`border rounded-lg p-4 transition-all cursor-pointer ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
                onClick={() => onClassSelect(classItem)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-900">
                    {classItem.name}
                  </h3>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                    {selectedFaculty}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    {studentCount} students
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {classItem.subjects.length} subjects
                  </div>
                  
                  {classItem.subjects.length > 0 && (
                    <div className="mt-2">
                      <div className="flex flex-wrap gap-1">
                        {classItem.subjects.slice(0, 3).map((subject, index) => (
                          <span
                            key={index}
                            className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full"
                          >
                            {subject}
                          </span>
                        ))}
                        {classItem.subjects.length > 3 && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            +{classItem.subjects.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2 mt-3 pt-3 border-t border-gray-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditClass(classItem);
                    }}
                    className="flex-1 text-xs bg-blue-50 text-blue-700 py-1 px-2 rounded hover:bg-blue-100 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateClass(classItem);
                    }}
                    className="flex-1 text-xs bg-gray-50 text-gray-700 py-1 px-2 rounded hover:bg-gray-100 transition-colors"
                  >
                    Duplicate
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
