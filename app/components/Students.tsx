"use client";
import { useQuery } from "@tanstack/react-query";
import { getStudents } from "../services/Students/students";

export default function Students() {
  const { isError, isPending, error, data } = useQuery({
    queryKey: ["students"],
    queryFn: getStudents,
  });
  if (isPending) {
    return <span>Loading...</span>;
  }
  if (isError) {
    return <span>{error.message}</span>;
  }
  return (
    <>
      {data.map((student) => {
        return (
          <div key={student.id}>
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
            <p>Student id: {student.id}</p>
            <p>created at: {student.createdAt}</p>
          </div>
        );
      })}
    </>
  );
}
