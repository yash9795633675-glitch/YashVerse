import { FaDownload, FaFilePdf } from "react-icons/fa";
import { Link } from "react-router-dom";

function PYQSection() {
  const pyqs = [
    {
      year: "1st Year",
      subjects:
        "Engineering Mathematics 1, Engineering Mathematics 2, Engineering Physics, Engineering Chemistry, Fundamental of Mechanical Engineering, Fundamental of Electronics Engineering, Fundamental of Electrical Engineering, Soft Skills, Programming for Problem Solving, Environment and Ecology",
      path: "/pyq/1st Year",
    },

    {
      year: "2nd Year",
      subjects:
        "DBMS, OS, DSA, Python, JavaScript, Computer Networks, Software Engineering, Data Science, Artificial Intelligence",
      path: "/pyq/2nd Year",
    },

    {
      year: "3rd Year",
      subjects: "Machine Learning, AI, CN",
      path: "/pyq/3rd Year",
    },

    {
      year: "4th Year",
      subjects: "Projects & Placements",
      path: "/pyq/4th Year",
    },
  ];

  return (
    <section className="bg-[#0F172A] py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-4">
          AKTU PYQs
        </h2>

        <p className="text-center text-gray-400 mb-14">
          Download previous year question papers year wise.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {pyqs.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl text-red-500 mb-5">
                <FaFilePdf />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {item.year}
              </h3>

              <p className="text-gray-400 mb-6 text-sm">
                {item.subjects}
              </p>

              <Link
                to={item.path}
                className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2"
              >
                <FaDownload />
                Open PYQs
              </Link>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PYQSection;