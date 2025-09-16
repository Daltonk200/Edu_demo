'use client';

import React, { useState, useMemo } from 'react';
import { TeacherAssignment, GradingData, Student, StudentGradeRow } from '@/types';
import MarksTable from './MarksTable';
import SummaryStats from './SummaryStats';

interface GradingPanelProps {
  assignment: TeacherAssignment;
  gradingData: GradingData;
  students: Student[];
  onUpdateGradingData: (updates: Partial<GradingData>) => void;
}

export default function GradingPanel({ 
  assignment, 
  gradingData, 
  students, 
  onUpdateGradingData 
}: GradingPanelProps) {
  const [currentSequence, setCurrentSequence] = useState(1);

  // Get available sequence numbers
  const sequenceNumbers = useMemo(() => {
    return Object.keys(gradingData.sequences).map(Number).sort();
  }, [gradingData.sequences]);

  // Calculate remark from mark
  const getRemarkFromMark = (mark: number | null): string => {
    if (mark === null) return '';
    if (mark >= 1 && mark <= 5) return 'Very Weak';
    if (mark >= 6 && mark <= 9) return 'Weak';
    if (mark >= 10 && mark <= 14) return 'Good';
    if (mark >= 15 && mark <= 17) return 'Very Good';
    if (mark >= 18 && mark <= 20) return 'Excellent';
    return '';
  };

  // Calculate total for a student (sum of all sequences * coef)
  const calculateTotal = (studentId: string): number => {
    let total = 0;
    sequenceNumbers.forEach(seqNum => {
      const mark = gradingData.sequences[seqNum]?.[studentId];
      if (mark !== null && mark !== undefined) {
        total += mark;
      }
    });
    return total * gradingData.coef;
  };

  // Process students into grade rows
  const gradeRows = useMemo((): StudentGradeRow[] => {
    const rows = students.map(student => {
      const marks: { [sequenceNumber: number]: number | null } = {};
      sequenceNumbers.forEach(seqNum => {
        marks[seqNum] = gradingData.sequences[seqNum]?.[student.id] || null;
      });

      const isOptional = gradingData.optionalStudents.has(student.id);
      const total = calculateTotal(student.id);
      const latestMark = marks[Math.max(...sequenceNumbers)] || null;
      const remark = getRemarkFromMark(latestMark);

      return {
        studentId: student.id,
        matricule: student.matricule,
        name: student.name,
        marks,
        isOptional,
        total,
        position: 0, // Will be calculated after sorting
        remark
      };
    });

    // Calculate positions for non-optional students
    const nonOptionalRows = rows.filter(row => !row.isOptional);
    const optionalRows = rows.filter(row => row.isOptional);

    // Sort non-optional by total (descending) and assign positions
    nonOptionalRows.sort((a, b) => b.total - a.total);
    nonOptionalRows.forEach((row, index) => {
      row.position = index + 1;
    });

    // Return non-optional first, then optional
    return [...nonOptionalRows, ...optionalRows];
  }, [students, gradingData, sequenceNumbers]);

  // Update coefficient
  const handleCoefChange = (newCoef: number) => {
    onUpdateGradingData({ coef: newCoef });
  };

  // Update student mark
  const handleMarkChange = (studentId: string, sequenceNumber: number, mark: number | null) => {
    onUpdateGradingData({
      sequences: {
        ...gradingData.sequences,
        [sequenceNumber]: {
          ...gradingData.sequences[sequenceNumber],
          [studentId]: mark
        }
      }
    });
  };

  // Toggle optional student
  const handleOptionalToggle = (studentId: string) => {
    const newOptionalStudents = new Set(gradingData.optionalStudents);
    if (newOptionalStudents.has(studentId)) {
      newOptionalStudents.delete(studentId);
    } else {
      newOptionalStudents.add(studentId);
    }
    onUpdateGradingData({ optionalStudents: newOptionalStudents });
  };

  // Add new sequence
  const handleAddSequence = () => {
    const nextSequenceNumber = Math.max(...sequenceNumbers) + 1;
    onUpdateGradingData({
      sequences: {
        ...gradingData.sequences,
        [nextSequenceNumber]: {}
      }
    });
  };

  // Calculate statistics for current sequence
  const currentSequenceMarks = useMemo(() => {
    const marks = Object.values(gradingData.sequences[currentSequence] || {})
      .filter(mark => mark !== null && mark !== undefined) as number[];
    
    // Exclude optional students
    const validMarks = marks.filter((_, index) => {
      const studentIds = Object.keys(gradingData.sequences[currentSequence] || {});
      const studentId = studentIds[index];
      return !gradingData.optionalStudents.has(studentId);
    });

    return validMarks;
  }, [gradingData.sequences, currentSequence, gradingData.optionalStudents]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {assignment.className} → {assignment.subject}
            </h2>
            <p className="text-sm text-gray-600">{assignment.faculty} Faculty</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Coefficient Dropdown */}
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Coef:</label>
              <select
                value={gradingData.coef}
                onChange={(e) => handleCoefChange(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {[1, 2, 3, 4, 5].map(coef => (
                  <option key={coef} value={coef}>{coef}</option>
                ))}
              </select>
            </div>

            {/* Sequence Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">View:</label>
              <select
                value={currentSequence}
                onChange={(e) => setCurrentSequence(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sequenceNumbers.map(seqNum => (
                  <option key={seqNum} value={seqNum}>Seq {seqNum}</option>
                ))}
              </select>
            </div>

            {/* Add Sequence Button */}
            <button
              onClick={handleAddSequence}
              className="px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              + Sequence
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <SummaryStats marks={currentSequenceMarks} sequenceNumber={currentSequence} />
      </div>

      {/* Marks Table */}
      <div className="flex-1 overflow-hidden">
        <MarksTable
          gradeRows={gradeRows}
          sequenceNumbers={sequenceNumbers}
          coef={gradingData.coef}
          onMarkChange={handleMarkChange}
          onOptionalToggle={handleOptionalToggle}
        />
      </div>
    </div>
  );
}
