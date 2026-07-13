import { FaBookOpen } from "react-icons/fa";
import { Link } from "react-router-dom";

function Syllabus() {
  const years = [
    "1st Year",
    "2nd Year",
    "3rd Year",
    "4th Year",
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-4">
          Syllabus 📚
        </h1>

        <p className="text-slate-400 text-center mb-10">
          Select your year to access the syllabus.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {years.map((year, index) => (
            <Link
              key={index}
              to={`/syllabus/${encodeURIComponent(year)}`}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:scale-105 transition duration-300"
            >
              <FaBookOpen className="text-5xl text-blue-500 mb-5" />

              <h2 className="text-3xl font-bold">
                {year}
              </h2>

              <p className="text-slate-400 mt-3">
                Open Subjects →
              </p>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Syllabus;