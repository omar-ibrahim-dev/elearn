import { api } from "../api";
import { Course } from "@/types";

export const getCourses = () => api<Course[]>("/courses");