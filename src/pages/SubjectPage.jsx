import { useEffect, useState } from "react";
import { FaBookOpen } from "react-icons/fa";
import { Link, useParams, useLocation } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function SubjectPage() {
  const { year } = useParams();
  const decodedYear = decodeURIComponent(year || "");
  const location = useLocation();

  const [subjects, setSubjects] = useState([]);

  const fallbackSubjects = {
    "1st Year": [
      {
        id: "fallback-1",
        subjectName: "Engineering Mathematics 1",
        branch: "Common",
        semester: "1",
      },
      {
        id: "fallback-2",
        subjectName: "Engineering Mathematics 2",
        branch: "Common",
        semester: "1",
      },
      {
        id: "fallback-3",
        subjectName: "Engineering Physics",
        branch: "Science",
        semester: "1",
      },
      {
        id: "fallback-4",
        subjectName: "Engineering Chemistry",
        branch: "Science",
        semester: "1",
      },
      {
        id: "fallback-5",
        subjectName: "Fundamentals of Mechanical Engineering",
        branch: "Engineering",
        semester: "1",
      },
      {
        id: "fallback-6",
        subjectName: "Fundamentals of Electronics Engineering",
        branch: "Engineering",
        semester: "1",
      },
    ],
    "2nd Year": [
      {
        id: "fallback-7",
        subjectName: "Thermodynamics",
        branch: "Mechanical",
        semester: "3",
      },
      {
        id: "fallback-8",
        subjectName: "Electrical Machines",
        branch: "Electrical",
        semester: "3",
      },
      {
        id: "fallback-9",
        subjectName: "Signals and Systems",
        branch: "Electronics",
        semester: "3",
      },
      {
        id: "fallback-10",
        subjectName: "Data Structures",
        branch: "Computer",
        semester: "3",
      },
      {
        id: "fallback-11",
        subjectName: "Engineering Chemistry II",
        branch: "Science",
        semester: "3",
      },
      {
        id: "fallback-12",
        subjectName: "Manufacturing Processes",
        branch: "Mechanical",
        semester: "3",
      },
    ],
    "3rd Year": [
      {
        id: "fallback-13",
        subjectName: "Control Systems",
        branch: "Electrical",
        semester: "5",
      },
      {
        id: "fallback-14",
        subjectName: "Database Management Systems",
        branch: "Computer",
        semester: "5",
      },
      {
        id: "fallback-15",
        subjectName: "Digital Electronics",
        branch: "Electronics",
        semester: "5",
      },
      {
        id: "fallback-16",
        subjectName: "Fluid Mechanics",
        branch: "Mechanical",
        semester: "5",
      },
      {
        id: "fallback-17",
        subjectName: "Microprocessors",
        branch: "Electronics",
        semester: "5",
      },
      {
        id: "fallback-18",
        subjectName: "Environmental Engineering",
        branch: "Common",
        semester: "5",
      },
    ],
    "4th Year": [
      {
        id: "fallback-19",
        subjectName: "Machine Design",
        branch: "Mechanical",
        semester: "7",
      },
      {
        id: "fallback-20",
        subjectName: "Power Electronics",
        branch: "Electrical",
        semester: "7",
      },
      {
        id: "fallback-21",
        subjectName: "Artificial Intelligence",
        branch: "Computer",
        semester: "7",
      },
      {
        id: "fallback-22",
        subjectName: "VLSI Design",
        branch: "Electronics",
        semester: "7",
      },
      {
        id: "fallback-23",
        subjectName: "Project Work",
        branch: "Common",
        semester: "7",
      },
      {
        id: "fallback-24",
        subjectName: "Industrial Management",
        branch: "Common",
        semester: "7",
      },
    ],
  };

  const fetchSubjects = async () => {
    const snapshot = await getDocs(collection(db, "subjects"));

    const arr = [];

    snapshot.forEach((doc) => {
      const data = doc.data();

      if (data.year === decodedYear) {
        arr.push({
          id: doc.id,
          ...data,
        });
      }
    });

    setSubjects(arr);
  };

  useEffect(() => {
    const load = async () => {
      await fetchSubjects();
    };

    load();
  }, [decodedYear]);

  const currentPath = location.pathname.includes("/pyq")
    ? "pyq"
    : location.pathname.includes("/syllabus")
    ? "syllabus"
    : "notes";

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white px-6 py-12">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-extrabold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          {year}
        </h1>

        <p className="text-slate-400 text-center mb-10">
          Select Subject
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {(subjects.length > 0 ? subjects : fallbackSubjects[decodedYear] || []).map((subject) => (

            <Link
              key={subject.id}
              to={`/${currentPath}/${encodeURIComponent(
                decodedYear
              )}/${encodeURIComponent(subject.subjectName)}`}
              className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800 rounded-3xl p-8 hover:shadow-xl hover:scale-105 transform transition duration-300"
            >

              <FaBookOpen className="text-4xl text-indigo-400 mb-5" />

              <h2 className="text-2xl font-semibold">
                {subject.subjectName}
              </h2>

              <p className="text-slate-400 mt-2">
                {subject.branch}
              </p>

              <p className="text-slate-500 text-sm mt-1">
                Semester {subject.semester}
              </p>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}

export default SubjectPage;