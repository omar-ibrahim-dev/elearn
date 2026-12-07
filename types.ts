export type Id = string
export interface Student {
  id: Id;
  fname: string;
  lname: string;
  username: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Instructor {
  id: Id;
  name: string;
  email: string;
  bio: string;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  title: string;
  id: Id;
  description?: string;
  category: CourseCategory;
  instructorId: Id;
  level: CourseLevel;
  language: string;
  isPaid: boolean;
  price?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CourseWithInstructor extends Course {
  instructor: Pick<Instructor, "id" | "name">;
}

export interface Enrollment {
  id: Id;
  studentId: Id;
  courseId: Id;
  completedVideosIds: Id[]; //for calculating the progress
  lastWatchedVideoId?: Id; //for continue learning in the future 
  enrolledAt: string; // for storing my courses bt date
}

export interface Video {
  id: Id;
  moduleId: Id;
  title: string;
  description?: string;
  videoUrl: string;
  duration: number; // seconds. Then will be calculated as a full course duration
  order: number; // order is used to determine the order or the video inside the module
  isPreview: boolean;
}

export interface Module {
  id: Id;
  courseId: Id;
  title: string;
  description?: string;
  order: number; // order is used to determine the order or the module inside the course
}

export type CourseCategory =
  | "web-development"
  | "AI"
  | "mobile-development"
  | "ui-ux"
  | "data-science"
  | "cybersecurity";

export type CourseLevel = "beginner" | "intermediate" | "advanced";
