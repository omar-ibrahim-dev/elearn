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
  description: string;
  category: CourseCategory;
  instructor: string;
  level: CourseLevel;
  language: string;
  lessons: Lesson[];
  duration: string;
  enrolledStudents: number;
  rating: number;
  isPaid: boolean;
  price?: number;
  createdAt: string;
  updatedAt: string;
  sections: string[];
}

export interface Lesson {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  order: number;
}


export type CourseCategory =
  | "web-development"
  | "mobile-development"
  | "ui-ux"
  | "data-science"
  | "cybersecurity";

export type CourseLevel =
  | "beginner"
  | "intermediate"
  | "advanced";