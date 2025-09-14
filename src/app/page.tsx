'use client';

import { useState } from 'react';
import { SchoolProvider } from '@/context/SchoolContext';
import Sidebar from '@/components/Sidebar';
import StudentsModule from '@/components/StudentsModule';
import TeachersModule from '@/components/TeachersModule';
import ClassesModule from '@/components/ClassesModule';

export default function Home() {
  const [activeModule, setActiveModule] = useState<'students' | 'teachers' | 'classes'>('students');

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'students':
        return <StudentsModule />;
      case 'teachers':
        return <TeachersModule />;
      case 'classes':
        return <ClassesModule />;
      default:
        return <StudentsModule />;
    }
  };

  return (
    <SchoolProvider>
      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar */}
        <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
        
        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderActiveModule()}
        </main>
      </div>
    </SchoolProvider>
  );
}
