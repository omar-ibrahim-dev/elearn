export interface Student {
  id: string;
  fname: string;
  lname: string;
  username: string;
  phone?: string;
  courses: Course[];
  createdAt: string;
  updatedAt: string;
}

export type Course = {
  name: string;
  id: string;
};
