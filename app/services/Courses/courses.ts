import { api } from "../api";
import { CourseWithInstructor } from "@/types";

export const getCourses = () => api<CourseWithInstructor[]>("/courses");
export const getCourseById = (id: string) => api<CourseWithInstructor>(`/courses/${id}`);
