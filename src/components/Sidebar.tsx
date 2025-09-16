'use client';

import React from 'react';

interface SidebarProps {
  activeModule: 'students' | 'teachers' | 'classes' | 'teacher-dashboard';
  onModuleChange: (module: 'students' | 'teachers' | 'classes' | 'teacher-dashboard') => void;
}

export default function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  const modules = [
    { id: 'students' as const, label: 'Students', icon: '🎓' },
    { id: 'teachers' as const, label: 'Teachers', icon: '👨‍🏫' },
    { id: 'classes' as const, label: 'Classes', icon: '🏫' },
    { id: 'teacher-dashboard' as const, label: 'Teacher Dashboard', icon: '📊' },
  ];

  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold">School Management</h1>
        <p className="text-gray-400 text-sm">Admin Dashboard</p>
      </div>
      
      <nav>
        <ul className="space-y-2">
          {modules.map((module) => (
            <li key={module.id}>
              <button
                onClick={() => onModuleChange(module.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                  activeModule === module.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <span className="text-lg">{module.icon}</span>
                <span className="font-medium">{module.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="mt-auto pt-8">
        <div className="border-t border-gray-700 pt-4">
          <p className="text-gray-400 text-xs">
            © 2025 School Management System
          </p>
        </div>
      </div>
    </div>
  );
}
