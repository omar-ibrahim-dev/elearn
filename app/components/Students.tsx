"use client"
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Student } from "@/types";
export const Students = () => {
  const queryClient = useQueryClient();
  const getStudents = async (): Promise<Student[]> => {
    const res = await fetch("https://api.example.com/students");
    if (!res.ok) throw new Error("Failed to fetch students");
    return res.json();
  };
  const { isError, isPending, error, data } = useQuery({
    queryKey: ["students"],
    queryFn: getStudents,
  });

  if (isPending) {
    return <span>Loading...</span>;
  }
  if (isError) {
    return <span>Error...</span>;
  }
  return (
    <>
      {data.map((student) => {
        return <div key={student.id}>
          <p>Student first name: {student.fname}</p>
          <p>Student last name: {student.lname}</p>
          <p>Student phone: {student.phone}</p>
          <p>
            Student Courses
            {student.courses.map((course) => (
              <span key={course.id}>{course.name}</span>
            ))}
          </p>
          <p>Student username: {student.username}</p>
          <p>Student id: {}</p>
        </div>;
      })}
    </>
  );
};
