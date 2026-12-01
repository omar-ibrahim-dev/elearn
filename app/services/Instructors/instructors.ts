import { api } from "../api";
import { Instructor } from "@/types";

export const getInstructors = () => api<Instructor[]>("/instructors");
