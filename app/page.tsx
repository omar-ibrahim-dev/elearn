import Students from "./components/Students";
import Courses from "./components/Courses";
export const instant = false;

export default function Home() {
  return (
    <div>
      <Students />
      <Courses/>
    </div>
  );
}
