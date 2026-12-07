import { courses } from "./data/courses";
import { instructors } from "./data/instructors";
import { videos } from "./data/videos";
import { modules } from "./data/modules";
import { Course, Instructor, Module, Video } from "@/types";

type Db = {
  courses: Course[];
  instructors: Instructor[];
  modules: Module[];
  videos: Video[];
};

const KEY = "elearn-db";

function load(): Db {
  const saved = localStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  return {
    courses: structuredClone(courses),
    instructors: structuredClone(instructors),
    modules: structuredClone(modules),
    videos: structuredClone(videos),
  };
}

export const db = load();

export function save() {
  localStorage.setItem(KEY, JSON.stringify(db));
}
