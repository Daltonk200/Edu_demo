// Types for the School Management System

export type Faculty = 'General' | 'Art' | 'Science' | 'Commercial' | 'Technical';

export type Sex = 'Male' | 'Female';

export interface Student {
  id: string;
  matricule: string;
  name: string;
  sex: Sex; 
  parentContact: string;
  faculty: Faculty;
  class: string;
}

export interface Teacher {
  id: string;
  matricule: string;
  name: string;
  contact: string;
  salary: string;
  subjects: string[];
  assignments: {
    classId: string;
    subject: string;
  }[];
}

export interface Class {
  id: string;
  name: string;
  faculty: Faculty;
  subjects: string[];
}

// Teacher Dashboard Types
export interface SequenceMarks {
  [studentId: string]: number | null; // null for missing marks
}

export interface GradingData {
  classId: string;
  subject: string;
  coef: number;
  sequences: {
    [sequenceNumber: number]: SequenceMarks;
  };
  optionalStudents: Set<string>; // Student IDs who don't take this subject
}

export interface TeacherAssignment {
  classId: string;
  className: string;
  subject: string;
  faculty: Faculty;
}

export interface StudentGradeRow {
  studentId: string;
  matricule: string;
  name: string;
  marks: { [sequenceNumber: number]: number | null };
  isOptional: boolean;
  total: number;
  position: number;
  remark: string;
}

// Faculty to Class mapping
export const FACULTY_CLASSES: Record<Faculty, string[]> = {
  General: ['Form 1', 'Form 2', 'Form 3'],
  Commercial: [
    'Form 1 Commercial',
    'Form 2 Commercial', 
    'Form 3 Commercial',
    'Form 4 Commercial',
    'Form 5 Commercial',
    'Lower Sixth Commercial',
    'Upper Sixth Commercial'
  ],
  Technical: [
    'Form 1 Technical',
    'Form 2 Technical',
    'Form 3 Technical', 
    'Form 4 Technical',
    'Form 5 Technical',
    'Lower Sixth Technical',
    'Upper Sixth Technical'
  ],
  Science: [
    'Form 4 Science',
    'Form 5 Science',
    'Lower Sixth Science',
    'Upper Sixth Science'
  ],
  Art: [
    'Form 4 Art',
    'Form 5 Art',
    'Lower Sixth Art',
    'Upper Sixth Art'
  ]
};

// Default subjects for each faculty
export const FACULTY_SUBJECTS: Record<Faculty, string[]> = {
  General: ['English', 'Mathematics', 'Science', 'History', 'Geography'],
  Commercial: ['English', 'Mathematics', 'Accounting', 'Economics', 'Business Studies', 'Computer Studies'],
  Technical: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Technical Drawing', 'Workshop Technology'],
  Science: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'],
  Art: ['English', 'Literature', 'History', 'Geography', 'French', 'Music', 'Art']
};

// Common subjects available for teacher selection
export const ALL_SUBJECTS = [
  'English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
  'History', 'Geography', 'Literature', 'French', 'Spanish', 'Music', 'Art',
  'Accounting', 'Economics', 'Business Studies', 'Computer Studies',
  'Technical Drawing', 'Workshop Technology', 'Physical Education',
  'Religious Studies', 'Moral Education', 'Life Skills'
];
