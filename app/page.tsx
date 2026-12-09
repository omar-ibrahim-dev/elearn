import Courses from "./components/Courses";
import Instructors from "./components/Instructors";
export const instant = false;

export default function Home() {
  return (
    <div>
      <Courses />
      <br />
      <Instructors />
    </div>
  );
}
