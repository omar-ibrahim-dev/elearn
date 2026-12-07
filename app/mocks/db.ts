import { courses } from "./data/courses";
import { instructors } from "./data/instructors";
import { Course, Instructor } from "@/types";

type Db = {
  courses: Course[];
  instructors: Instructor[];
};

const KEY = "elearn-db";

function load(): Db {
  const saved = localStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  return {
    courses: structuredClone(courses),
    instructors: structuredClone(instructors),
  };
}

export const db = load();

export function save() {
  localStorage.setItem(KEY, JSON.stringify(db));
}
