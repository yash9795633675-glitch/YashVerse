import {
  FaCalculator,
  FaPython,
  FaDatabase,
  FaBrain,
  FaNetworkWired,
  FaFileAlt,
  FaBook,
  FaCode,
} from "react-icons/fa";

function Subjects() {
  const subjects = [
    {
      name: "Engineering Mathematics",
      icon: <FaCalculator />,
    },
    {
      name: "Python Programming",
      icon: <FaPython />,
    },
    {
      name: "Operating System",
      icon: <FaCode />,
    },
    {
      name: "Data Structures",
      icon: <FaBook />,
    },
    {
      name: "DBMS",
      icon: <FaDatabase />,
    },
    {
      name: "Artificial Intelligence",
      icon: <FaBrain />,
    },
    {
      name: "Computer Networks",
      icon: <FaNetworkWired />,
    },
    {
      name: "AKTU PYQs",
      icon: <FaFileAlt />,
    },
  ];

  return (
    <section className="bg-[#0F172A] py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-white mb-4">
          Trending Subjects
        </h2>

        <p className="text-center text-gray-400 mb-14">
          Explore the most important subjects for AKTU students.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {subjects.map((subject, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-3xl p-6 hover:border-blue-500 hover:-translate-y-2 transition duration-300 cursor-pointer"
            >
              <div className="text-4xl text-blue-500 mb-4">
                {subject.icon}
              </div>

              <h3 className="text-lg font-semibold text-white">
                {subject.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Subjects;