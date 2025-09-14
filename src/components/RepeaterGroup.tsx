'use client';

import React from 'react';
import { useSchool } from '@/context/SchoolContext';

interface Assignment {
  classId: string;
  subject: string;
}

interface RepeaterGroupProps {
  assignments: Assignment[];
  onChange: (assignments: Assignment[]) => void;
  availableClasses: { id: string; name: string }[];
  availableSubjects: string[];
  excludeTeacherId?: string;
  label?: string;
}

export default function RepeaterGroup({
  assignments,
  onChange,
  availableClasses,
  availableSubjects,
  excludeTeacherId,
  label = "Class-Subject Assignments"
}: RepeaterGroupProps) {
  const { getAssignedSubjectsForClass } = useSchool();
  
  const addAssignment = () => {
    const newAssignment: Assignment = {
      classId: '',
      subject: ''
    };
    onChange([...assignments, newAssignment]);
  };

  const removeAssignment = (index: number) => {
    onChange(assignments.filter((_, i) => i !== index));
  };

  const updateAssignment = (index: number, field: keyof Assignment, value: string) => {
    const updatedAssignments = assignments.map((assignment, i) => 
      i === index ? { ...assignment, [field]: value } : assignment
    );
    onChange(updatedAssignments);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
        <button
          type="button"
          onClick={addAssignment}
          className="inline-flex items-center px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          + Add Assignment
        </button>
      </div>

      {assignments.length === 0 ? (
        <div className="text-center py-4 text-gray-500 text-sm border-2 border-dashed border-gray-200 rounded-md">
          No assignments yet. Click &quot;Add Assignment&quot; to start.
        </div>
      ) : (
        <div className="space-y-2">
          {assignments.map((assignment, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
              {/* Class Dropdown */}
              <div className="flex-1">
                <select
                  value={assignment.classId}
                  onChange={(e) => updateAssignment(index, 'classId', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Class</option>
                  {availableClasses.map((cls) => (
                    <option key={cls.id} value={cls.id}>
                      {cls.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject Dropdown */}
              <div className="flex-1">
                <select
                  value={assignment.subject}
                  onChange={(e) => updateAssignment(index, 'subject', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={availableSubjects.length === 0}
                >
                  <option value="">Select Subject</option>
                  {availableSubjects.map((subject) => {
                    const isAssigned = Boolean(assignment.classId) && 
                      getAssignedSubjectsForClass(assignment.classId, excludeTeacherId).includes(subject);
                    
                    return (
                      <option 
                        key={subject} 
                        value={subject}
                        disabled={isAssigned}
                        style={{ 
                          color: isAssigned ? '#9CA3AF' : 'inherit',
                          fontStyle: isAssigned ? 'italic' : 'normal'
                        }}
                      >
                        {subject} {isAssigned ? '(Already assigned)' : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Remove Button */}
              <button
                type="button"
                onClick={() => removeAssignment(index)}
                className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                title="Remove assignment"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {availableSubjects.length === 0 && assignments.length > 0 && (
        <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-md p-2">
          ⚠️ Please select subjects first to assign them to classes.
        </p>
      )}
    </div>
  );
}
