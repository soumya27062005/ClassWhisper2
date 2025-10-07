import { Class, Assignment, Announcement, User, StudentProgress } from '@/types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  role: 'student',
};

export const mockTeacher: User = {
  id: '2',
  name: 'Dr. Sarah Martinez',
  email: 'sarah.martinez@example.com',
  role: 'teacher',
};

export const mockClasses: Class[] = [
  {
    id: '1',
    name: 'Advanced Mathematics',
    code: 'MATH301',
    teacherId: '2',
    teacherName: 'Dr. Sarah Martinez',
    subject: 'Mathematics',
    description: 'Calculus and advanced algebra',
    students: 28,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Physics 101',
    code: 'PHY101',
    teacherId: '3',
    teacherName: 'Prof. James Chen',
    subject: 'Physics',
    description: 'Introduction to classical mechanics',
    students: 32,
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    name: 'Computer Science Fundamentals',
    code: 'CS101',
    teacherId: '4',
    teacherName: 'Dr. Emily White',
    subject: 'Computer Science',
    description: 'Programming basics and data structures',
    students: 35,
    createdAt: new Date('2024-01-12'),
  },
];

export const mockAssignments: Assignment[] = [
  {
    id: '1',
    classId: '1',
    title: 'Calculus Problem Set 5',
    description: 'Complete problems 1-20 from chapter 7. Show all work.',
    dueDate: new Date('2024-12-20'),
    points: 100,
    status: 'pending',
  },
  {
    id: '2',
    classId: '1',
    title: 'Linear Algebra Quiz',
    description: 'Online quiz covering matrices and determinants',
    dueDate: new Date('2024-12-22'),
    points: 50,
    status: 'pending',
  },
  {
    id: '3',
    classId: '2',
    title: 'Lab Report: Pendulum Motion',
    description: 'Submit your analysis of the pendulum experiment',
    dueDate: new Date('2024-12-18'),
    points: 75,
    status: 'submitted',
    submittedAt: new Date('2024-12-17'),
  },
  {
    id: '4',
    classId: '3',
    title: 'Binary Search Tree Implementation',
    description: 'Implement a BST with insert, delete, and search methods',
    dueDate: new Date('2024-12-25'),
    points: 150,
    status: 'pending',
  },
];

export const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    classId: '1',
    title: 'Midterm Exam Schedule',
    content: 'The midterm exam will be held on December 28th at 10 AM in Room 301. Please arrive 15 minutes early.',
    authorId: '2',
    authorName: 'Dr. Sarah Martinez',
    createdAt: new Date('2024-12-10'),
    pinned: true,
  },
  {
    id: '2',
    classId: '1',
    title: 'Office Hours This Week',
    content: 'I will have extended office hours this week: Mon-Wed 2-5 PM. No appointment needed!',
    authorId: '2',
    authorName: 'Dr. Sarah Martinez',
    createdAt: new Date('2024-12-15'),
    pinned: false,
  },
  {
    id: '3',
    classId: '2',
    title: 'Lab Equipment Reminder',
    content: 'Please remember to bring your lab notebooks to every class. They will be collected at the end of the semester.',
    authorId: '3',
    authorName: 'Prof. James Chen',
    createdAt: new Date('2024-12-12'),
    pinned: false,
  },
];

export const mockProgress: StudentProgress[] = [
  {
    classId: '1',
    className: 'Advanced Mathematics',
    completed: 8,
    total: 12,
    grade: 87,
  },
  {
    classId: '2',
    className: 'Physics 101',
    completed: 10,
    total: 14,
    grade: 92,
  },
  {
    classId: '3',
    className: 'Computer Science Fundamentals',
    completed: 6,
    total: 10,
    grade: 95,
  },
];
