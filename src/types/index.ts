export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Class {
  id: string;
  name: string;
  code: string;
  teacherId: string;
  teacherName: string;
  subject: string;
  description?: string;
  students: number;
  createdAt: Date;
}

export interface Assignment {
  id: string;
  classId: string;
  title: string;
  description: string;
  dueDate: Date;
  points: number;
  status: 'pending' | 'submitted' | 'graded';
  grade?: number;
  submittedAt?: Date;
  fileUrl?: string;
}

export interface Announcement {
  id: string;
  classId: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
  pinned: boolean;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  content: string;
  fileUrl?: string;
  submittedAt: Date;
  grade?: number;
  feedback?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface StudentProgress {
  classId: string;
  className: string;
  completed: number;
  total: number;
  grade: number;
}
