import { courses } from "./data/courses";
import { instructors } from "./data/instructors";
import { videos } from "./data/videos";
import { modules } from "./data/modules";
import {
  Course,
  Enrollment,
  Instructor,
  Module,
  Student,
  Video,
} from "@/types";
import { enrollments } from "./data/enrollments";
import { students } from "./data/students";

type Db = {
  courses: Course[];
  instructors: Instructor[];
  students: Student[];
  modules: Module[];
  videos: Video[];
  enrollments: Enrollment[];
};

const KEY = "elearn-db";

function load(): Db {
  const saved = localStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  return {
    courses: structuredClone(courses),
    instructors: structuredClone(instructors),
    students: structuredClone(students),
    modules: structuredClone(modules),
    videos: structuredClone(videos),
    enrollments: structuredClone(enrollments),
  };
}

export const db = load();

export function save() {
  localStorage.setItem(KEY, JSON.stringify(db));
}
