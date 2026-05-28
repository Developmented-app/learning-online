export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor';
  avatar: string;
  balance: number; // in USD
}

export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g., "10:30"
  content: string; // lecture description / Markdown notes
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  instructorId: string;
  instructorName: string;
  instructorAvatar: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  price: number; // 0 for free
  rating: number;
  reviewsCount: number;
  thumbnail: string;
  modules: CourseModule[];
  studentsCount: number;
  isPublished: boolean;
  createdAt: string;
}

export interface Enrollment {
  courseId: string;
  completedLessons: string[]; // array of Lesson IDs
  enrolledAt: string;
  completedAt?: string; // set when 100% finished
}

export interface Transaction {
  id: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  senderName: string;
  date: string;
  type: 'purchase' | 'earning';
}

export interface ChatMessage {
  id: string;
  courseId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
}

export interface Review {
  id: string;
  courseId: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
}
