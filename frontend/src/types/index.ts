// User & Authentication Types
export interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  createdAt: string;
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
  dob: string;
  address: string;
  emergencyContact: string;
  courseIds: number[];
}

// Student Types
export interface Student {
  id: number;
  userId: number;
  dob: string;
  address: string;
  emergencyContact: string;
  user?: User;
}

// Course Types
export enum CourseType {
  MUSIC = 'MUSIC',
  DANCE = 'DANCE',
}

export interface Course {
  id: number;
  name: string;
  type: CourseType;
  description: string;
  fees: number;
  duration: string;
  certificationAvailable?: boolean;
}

// Enrollment Types
export enum EnrollmentStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface Enrollment {
  id: number;
  studentId: number;
  courseId: number;
  enrollmentDate: string;
  status: EnrollmentStatus;
  student?: Student;
  course?: Course;
}

// Payment Types
export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export interface Payment {
  id: number;
  enrollmentId: number;
  amount: number;
  paymentDate: string;
  status: PaymentStatus;
  transactionId?: string;
  enrollment?: Enrollment;
}

// Performance Types
export interface Performance {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  imageUrl?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
