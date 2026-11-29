import { api } from "../api";
import { Student } from "@/types";

export const getStudents = () => api<Student[]>("/students");