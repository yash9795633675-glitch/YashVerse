import { FaBookOpen } from "react-icons/fa";
import { Link, useParams, useLocation } from "react-router-dom";

function SubjectPage() {
  const { year } = useParams();
  const location = useLocation();

  const subjectsData = {
    "1st Year": [
      "Engineering Mathematics 1",
      "Engineering Mathematics 2",
      "Engineering Physics",
      "Engineering Chemistry",
      "Fundamental of Mechanical Engineering",
      "Fundamental of Electronics Engineering",
      "Fundamental of Electrical Engineering",
      "Soft Skills",
      "Programming for Problem Solving",
      "Environment and Ecology",
    ],

    "2nd Year": [
      "DBMS",
      "Operating System",
      "Data Structures",
      "Python",
      "JavaScript",
      "Computer Networks",
      "Software Engineering",
      "Data Science",
      "Artificial Intelligence",
    ],

    "3rd Year": [
      "Machine Learning",
      "Artificial Intelligence",
      "Computer Networks",
    ],

    "4th Year": [
      "Projects & Placements",
    ],
  };

  const subjects = subjectsData[year] || [];

  const currentPath = location.pathname.includes("/pyq")
    ? "pyq"
    : location.pathname.includes("/syllabus")
    ? "syllabus"
    : "notes";

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">
          {year}
        </h1>

        <p className="text-slate-400 text-center mb-10">
          Select Subject
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {subjects.map((subject, index) => (
            <Link
              key={index}
              to={`/${currentPath}/${encodeURIComponent(
                year
              )}/${encodeURIComponent(subject)}`}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:scale-105 transition duration-300"
            >
              <FaBookOpen className="text-4xl text-blue-500 mb-5" />

              <h2 className="text-2xl font-bold">
                {subject}
              </h2>

              <p className="text-slate-400 mt-3">
                Open →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SubjectPage;