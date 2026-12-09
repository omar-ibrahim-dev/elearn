import { api } from "../api";
import { CourseDetail, CourseWithInstructor } from "@/types";

export const getCourses = () => api<CourseWithInstructor[]>("/courses");
export const getCourseById = (id: string) =>
  api<CourseDetail>(`/courses/${id}`);
