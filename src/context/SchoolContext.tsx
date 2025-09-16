'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Student, Teacher, Class, Faculty, FACULTY_CLASSES, FACULTY_SUBJECTS } from '@/types';

// localStorage utilities
const STORAGE_KEY = 'schoolData';

const saveToLocalStorage = (data: SchoolState): void => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, serializedData);
  } catch (error) {
    console.error('Failed to save data to localStorage:', error);
  }
};

const loadFromLocalStorage = (): SchoolState | null => {
  try {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    if (serializedData === null) {
      return null;
    }
    return JSON.parse(serializedData) as SchoolState;
  } catch (error) {
    console.error('Failed to load data from localStorage:', error);
    return null;
  }
};

const clearLocalStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('School data cleared from localStorage');
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
};

interface SchoolState {
  students: Student[];
  teachers: Teacher[];
  classes: Class[];
  nextStudentId: number;
  nextTeacherId: number;
  nextClassId: number;
}

type SchoolAction = 
  | { type: 'ADD_STUDENT'; payload: Omit<Student, 'id' | 'matricule'> }
  | { type: 'UPDATE_STUDENT'; payload: Student }
  | { type: 'DELETE_STUDENT'; payload: string }
  | { type: 'ADD_TEACHER'; payload: Omit<Teacher, 'id' | 'matricule'> }
  | { type: 'UPDATE_TEACHER'; payload: Teacher }
  | { type: 'DELETE_TEACHER'; payload: string }
  | { type: 'ADD_CLASS'; payload: Omit<Class, 'id'> }
  | { type: 'UPDATE_CLASS'; payload: Class }
  | { type: 'DELETE_CLASS'; payload: string }
  | { type: 'DUPLICATE_CLASS'; payload: { originalClassId: string; newName: string } };

// Helper function to check for assignment conflicts
const checkAssignmentConflicts = (
  newAssignments: { classId: string; subject: string }[],
  existingTeachers: Teacher[],
  excludeTeacherId?: string
): { hasConflict: boolean; conflictDetails: string[] } => {
  const conflicts: string[] = [];
  
  for (const newAssignment of newAssignments) {
    for (const teacher of existingTeachers) {
      // Skip the teacher being updated
      if (excludeTeacherId && teacher.id === excludeTeacherId) continue;
      
      const existingConflict = teacher.assignments.find(
        assignment => 
          assignment.classId === newAssignment.classId && 
          assignment.subject === newAssignment.subject
      );
      
      if (existingConflict) {
        conflicts.push(`${newAssignment.subject} in this class is already assigned to ${teacher.name}`);
      }
    }
  }
  
  return {
    hasConflict: conflicts.length > 0,
    conflictDetails: conflicts
  };
};

// Initialize default classes
const initializeDefaultClasses = (): Class[] => {
  const classes: Class[] = [];
  let id = 1;
  
  Object.entries(FACULTY_CLASSES).forEach(([faculty, classNames]) => {
    classNames.forEach(className => {
      classes.push({
        id: id.toString(),
        name: className,
        faculty: faculty as Faculty,
        subjects: FACULTY_SUBJECTS[faculty as Faculty]
      });
      id++;
    });
  });
  
  return classes;
};

const getInitialState = (): SchoolState => {
  // Try to load from localStorage first
  if (typeof window !== 'undefined') {
    const savedState = loadFromLocalStorage();
    if (savedState) {
      // Validate that the saved state has the required structure
      if (savedState.students && savedState.teachers && savedState.classes && 
          typeof savedState.nextStudentId === 'number' && 
          typeof savedState.nextTeacherId === 'number' && 
          typeof savedState.nextClassId === 'number') {
        return savedState;
      }
    }
  }
  
  // Fall back to default initial state
  return {
    students: [],
    teachers: [],
    classes: initializeDefaultClasses(),
    nextStudentId: 1,
    nextTeacherId: 1,
    nextClassId: Object.values(FACULTY_CLASSES).flat().length + 1,
  };
};

const initialState: SchoolState = getInitialState();

function schoolReducer(state: SchoolState, action: SchoolAction): SchoolState {
  switch (action.type) {
    case 'ADD_STUDENT': {
      const matricule = `STU${state.nextStudentId.toString().padStart(3, '0')}`;
      const newStudent: Student = {
        ...action.payload,
        id: state.nextStudentId.toString(),
        matricule,
      };
      return {
        ...state,
        students: [...state.students, newStudent],
        nextStudentId: state.nextStudentId + 1,
      };
    }
    
    case 'UPDATE_STUDENT': {
      return {
        ...state,
        students: state.students.map(student => 
          student.id === action.payload.id ? action.payload : student
        ),
      };
    }
    
    case 'DELETE_STUDENT': {
      return {
        ...state,
        students: state.students.filter(student => student.id !== action.payload),
      };
    }
    
    case 'ADD_TEACHER': {
      // Check for assignment conflicts
      const { hasConflict, conflictDetails } = checkAssignmentConflicts(
        action.payload.assignments,
        state.teachers
      );
      
      if (hasConflict) {
        throw new Error(`Assignment conflict: ${conflictDetails.join('; ')}`);
      }
      
      const matricule = `TCH${state.nextTeacherId.toString().padStart(3, '0')}`;
      const newTeacher: Teacher = {
        ...action.payload,
        id: state.nextTeacherId.toString(),
        matricule,
      };
      return {
        ...state,
        teachers: [...state.teachers, newTeacher],
        nextTeacherId: state.nextTeacherId + 1,
      };
    }
    
    case 'UPDATE_TEACHER': {
      // Check for assignment conflicts (excluding the teacher being updated)
      const { hasConflict, conflictDetails } = checkAssignmentConflicts(
        action.payload.assignments,
        state.teachers,
        action.payload.id
      );
      
      if (hasConflict) {
        throw new Error(`Assignment conflict: ${conflictDetails.join('; ')}`);
      }
      
      return {
        ...state,
        teachers: state.teachers.map(teacher => 
          teacher.id === action.payload.id ? action.payload : teacher
        ),
      };
    }
    
    case 'DELETE_TEACHER': {
      return {
        ...state,
        teachers: state.teachers.filter(teacher => teacher.id !== action.payload),
      };
    }
    
    case 'ADD_CLASS': {
      const newClass: Class = {
        ...action.payload,
        id: state.nextClassId.toString(),
      };
      return {
        ...state,
        classes: [...state.classes, newClass],
        nextClassId: state.nextClassId + 1,
      };
    }
    
    case 'UPDATE_CLASS': {
      return {
        ...state,
        classes: state.classes.map(cls => 
          cls.id === action.payload.id ? action.payload : cls
        ),
      };
    }
    
    case 'DELETE_CLASS': {
      return {
        ...state,
        classes: state.classes.filter(cls => cls.id !== action.payload),
      };
    }
    
    case 'DUPLICATE_CLASS': {
      const originalClass = state.classes.find(cls => cls.id === action.payload.originalClassId);
      if (!originalClass) {
        throw new Error('Original class not found for duplication');
      }
      
      const newClass: Class = {
        id: state.nextClassId.toString(),
        name: action.payload.newName,
        faculty: originalClass.faculty,
        subjects: [...originalClass.subjects], // Copy subjects from original
      };
      
      return {
        ...state,
        classes: [...state.classes, newClass],
        nextClassId: state.nextClassId + 1,
      };
    }
    
    default:
      return state;
  }
}

interface SchoolContextType {
  state: SchoolState;
  dispatch: React.Dispatch<SchoolAction>;
  getAssignedSubjectsForClass: (classId: string, excludeTeacherId?: string) => string[];
  getStudentsByClass: (className: string) => Student[];
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

export function SchoolProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(schoolReducer, initialState);
  
  // Auto-save state to localStorage whenever it changes
  useEffect(() => {
    // Only save to localStorage in the browser environment
    if (typeof window !== 'undefined') {
      saveToLocalStorage(state);
    }
  }, [state]);
  
  const getAssignedSubjectsForClass = (classId: string, excludeTeacherId?: string): string[] => {
    const assignedSubjects: string[] = [];
    
    state.teachers.forEach(teacher => {
      // Skip the teacher being excluded (useful when editing)
      if (excludeTeacherId && teacher.id === excludeTeacherId) return;
      
      teacher.assignments.forEach(assignment => {
        if (assignment.classId === classId) {
          assignedSubjects.push(assignment.subject);
        }
      });
    });
    
    return assignedSubjects;
  };

  const getStudentsByClass = (className: string): Student[] => {
    return state.students.filter(student => student.class === className);
  };
  
  return (
    <SchoolContext.Provider value={{ state, dispatch, getAssignedSubjectsForClass, getStudentsByClass }}>
      {children}
    </SchoolContext.Provider>
  );
}export function useSchool() {
  const context = useContext(SchoolContext);
  if (context === undefined) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
}
