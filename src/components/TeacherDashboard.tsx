'use client';

import React, { useState, useMemo } from 'react';
import { useSchool } from '@/context/SchoolContext';
import { TeacherAssignment, GradingData } from '@/types';
import ClassesSidebar from './teacher/ClassesSidebar';
import GradingPanel from './teacher/GradingPanel';

export default function TeacherDashboard() {
  const { state } = useSchool();
  
  // For demo purposes, assume first teacher is logged in
  const currentTeacher = state.teachers[0];
  
  const [selectedAssignment, setSelectedAssignment] = useState<TeacherAssignment | null>(null);
  const [gradingData, setGradingData] = useState<{ [key: string]: GradingData }>({});

  // Get teacher's assignments
  const teacherAssignments = useMemo(() => {
    if (!currentTeacher) return [];
    
    return currentTeacher.assignments.map(assignment => {
      const classInfo = state.classes.find(cls => cls.id === assignment.classId);
      return {
        classId: assignment.classId,
        className: classInfo?.name || 'Unknown Class',
        subject: assignment.subject,
        faculty: classInfo?.faculty || 'General'
      } as TeacherAssignment;
    });
  }, [currentTeacher, state.classes]);

  // Initialize grading data for an assignment
  const initializeGradingData = (assignment: TeacherAssignment): GradingData => {
    const key = `${assignment.classId}-${assignment.subject}`;
    
    if (gradingData[key]) {
      return gradingData[key];
    }

    const newData: GradingData = {
      classId: assignment.classId,
      subject: assignment.subject,
      coef: 1,
      sequences: {
        1: {} // Start with Sequence 1
      },
      optionalStudents: new Set()
    };

    setGradingData(prev => ({
      ...prev,
      [key]: newData
    }));

    return newData;
  };

  // Update grading data
  const updateGradingData = (assignment: TeacherAssignment, updates: Partial<GradingData>) => {
    const key = `${assignment.classId}-${assignment.subject}`;
    setGradingData(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        ...updates
      }
    }));
  };

  const handleAssignmentSelect = (assignment: TeacherAssignment) => {
    setSelectedAssignment(assignment);
    initializeGradingData(assignment);
  };

  if (!currentTeacher) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Teacher Found</h2>
          <p className="text-gray-600">Please add teachers in the Admin Dashboard first.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Teacher Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">Welcome, {currentTeacher.name}</p>
        </div>
        
        <ClassesSidebar
          assignments={teacherAssignments}
          selectedAssignment={selectedAssignment}
          onAssignmentSelect={handleAssignmentSelect}
        />
      </div>

      {/* Main Panel */}
      <div className="flex-1 overflow-hidden">
        {selectedAssignment ? (
          <GradingPanel
            assignment={selectedAssignment}
            gradingData={gradingData[`${selectedAssignment.classId}-${selectedAssignment.subject}`]}
            students={state.students.filter(student => student.class === selectedAssignment.className)}
            onUpdateGradingData={(updates: Partial<GradingData>) => updateGradingData(selectedAssignment, updates)}
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Select a Class</h2>
              <p className="text-gray-600">Choose a class-subject combination from the sidebar to start grading.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
