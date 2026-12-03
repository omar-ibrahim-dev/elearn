export interface Student {
  id: string;
  fname: string;
  lname: string;
  username: string;
  phone?: string;
  courses: Pick<Course, "id" | "name">[];
  createdAt: string;
  updatedAt: string;
}

export interface Instructor {
  id: string;
  name: string;
  email: string;
  bio: string;
  courses: Pick<Course, "id" | "name">[];
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  name: string;
  id: string;
  videoUrl: string;
  description?: string;
  category: CourseCategory;
  instructor: Pick<Instructor, "id" | "name">;
  level: CourseLevel;
  language: string;
  modules: Module[];
  duration: number;
  enrolledStudents: number;
  rating: number;
  isPaid: boolean;
  price?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Video {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  duration: number;
  order: number; // order is used to determine the order or the video inside the module
  isPreview: boolean;
}

export interface Module {
  id: string;
  title: string;
  description?: string;
  order: number; // order is used to determine the order or the module inside the course
  videos: Video[];
}

export type CourseCategory =
  | "web-development"
  | "AI"
  | "mobile-development"
  | "ui-ux"
  | "data-science"
  | "cybersecurity";

export type CourseLevel = "beginner" | "intermediate" | "advanced";
