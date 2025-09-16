'use client';

import React from 'react';
import { StudentGradeRow } from '@/types';

interface MarksTableProps {
  gradeRows: StudentGradeRow[];
  sequenceNumbers: number[];
  coef: number;
  onMarkChange: (studentId: string, sequenceNumber: number, mark: number | null) => void;
  onOptionalToggle: (studentId: string) => void;
}

export default function MarksTable({ 
  gradeRows, 
  sequenceNumbers, 
  coef, 
  onMarkChange, 
  onOptionalToggle 
}: MarksTableProps) {
  
  const handleMarkInputChange = (studentId: string, sequenceNumber: number, value: string) => {
    const mark = value === '' ? null : Number(value);
    if (mark !== null && (mark < 0 || mark > 20)) return; // Validate range
    onMarkChange(studentId, sequenceNumber, mark);
  };

  return (
    <div className="overflow-auto h-full">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50 sticky top-0">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Matricule
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Student Name
            </th>
            {sequenceNumbers.map(seqNum => (
              <th key={seqNum} className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Seq {seqNum}
              </th>
            ))}
            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              Position
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              Coef
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              Total
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              Remark
            </th>
            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              Optional
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {gradeRows.map((row) => (
            <tr 
              key={row.studentId} 
              className={`${row.isOptional ? 'bg-gray-100 text-gray-500' : 'hover:bg-gray-50'}`}
            >
              {/* Matricule */}
              <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                {row.matricule}
              </td>
              
              {/* Student Name */}
              <td className="px-4 py-3 whitespace-nowrap text-sm">
                {row.name}
              </td>
              
              {/* Sequence Marks */}
              {sequenceNumbers.map(seqNum => (
                <td key={seqNum} className="px-4 py-3 whitespace-nowrap text-center">
                  <input
                    type="number"
                    min="0"
                    max="20"
                    step="0.1"
                    value={row.marks[seqNum] || ''}
                    onChange={(e) => handleMarkInputChange(row.studentId, seqNum, e.target.value)}
                    disabled={row.isOptional}
                    className={`w-16 px-2 py-1 text-sm text-center border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      row.isOptional 
                        ? 'bg-gray-100 border-gray-200 cursor-not-allowed' 
                        : 'border-gray-300'
                    }`}
                    placeholder="-"
                  />
                </td>
              ))}
              
              {/* Position */}
              <td className="px-4 py-3 whitespace-nowrap text-sm text-center font-medium">
                {row.isOptional ? '-' : row.position}
              </td>
              
              {/* Coefficient */}
              <td className="px-4 py-3 whitespace-nowrap text-sm text-center">
                {coef}
              </td>
              
              {/* Total */}
              <td className="px-4 py-3 whitespace-nowrap text-sm text-center font-medium">
                {row.isOptional ? '-' : row.total.toFixed(1)}
              </td>
              
              {/* Remark */}
              <td className="px-4 py-3 whitespace-nowrap text-sm text-center">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  row.remark === 'Excellent' ? 'bg-green-100 text-green-800' :
                  row.remark === 'Very Good' ? 'bg-blue-100 text-blue-800' :
                  row.remark === 'Good' ? 'bg-yellow-100 text-yellow-800' :
                  row.remark === 'Weak' ? 'bg-orange-100 text-orange-800' :
                  row.remark === 'Very Weak' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {row.remark || '-'}
                </span>
              </td>
              
              {/* Optional Toggle */}
              <td className="px-4 py-3 whitespace-nowrap text-center">
                <button
                  onClick={() => onOptionalToggle(row.studentId)}
                  className={`p-1 rounded-full transition-colors ${
                    row.isOptional 
                      ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' 
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                  title={row.isOptional ? 'Mark as taking subject' : 'Mark as not taking subject'}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {gradeRows.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Students Found</h3>
          <p className="text-gray-500">No students are enrolled in this class.</p>
        </div>
      )}
    </div>
  );
}
