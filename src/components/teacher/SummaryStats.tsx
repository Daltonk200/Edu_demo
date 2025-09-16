'use client';

import React from 'react';

interface SummaryStatsProps {
  marks: number[];
  sequenceNumber: number;
}

export default function SummaryStats({ marks, sequenceNumber }: SummaryStatsProps) {
  const minMark = marks.length > 0 ? Math.min(...marks) : 0;
  const maxMark = marks.length > 0 ? Math.max(...marks) : 0;
  const average = marks.length > 0 ? marks.reduce((sum, mark) => sum + mark, 0) / marks.length : 0;

  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-3">
        Sequence {sequenceNumber} Statistics ({marks.length} students)
      </h3>
      
      <div className="grid grid-cols-3 gap-4">
        {/* Minimum Mark */}
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Min Mark</div>
          <div className={`text-lg font-bold ${
            minMark < 10 ? 'text-red-600' : minMark < 15 ? 'text-yellow-600' : 'text-green-600'
          }`}>
            {marks.length > 0 ? minMark.toFixed(1) : '-'}
          </div>
        </div>
        
        {/* Maximum Mark */}
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Max Mark</div>
          <div className={`text-lg font-bold ${
            maxMark < 10 ? 'text-red-600' : maxMark < 15 ? 'text-yellow-600' : 'text-green-600'
          }`}>
            {marks.length > 0 ? maxMark.toFixed(1) : '-'}
          </div>
        </div>
        
        {/* Average */}
        <div className="text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Average</div>
          <div className={`text-lg font-bold ${
            average < 10 ? 'text-red-600' : average < 15 ? 'text-yellow-600' : 'text-green-600'
          }`}>
            {marks.length > 0 ? average.toFixed(1) : '-'}
          </div>
        </div>
      </div>
      
      {marks.length === 0 && (
        <div className="text-center text-gray-500 text-sm mt-2">
          No marks entered for this sequence yet
        </div>
      )}
    </div>
  );
}
