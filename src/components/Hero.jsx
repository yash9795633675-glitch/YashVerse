import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

import {
  FaBook,
  FaFileAlt,
  FaRobot,
  FaChartLine,
  FaSearch,
} from "react-icons/fa";
import { showToast } from "../utils/toast";

function Hero() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const subjects = [
    {
      name: "Engineering Mathematics 1",
      year: "1st Year",
    },
    {
      name: "Engineering Mathematics 2",
      year: "1st Year",
    },
    {
      name: "Engineering Physics",
      year: "1st Year",
    },
    {
      name: "Engineering Chemistry",
      year: "1st Year",
    },
    {
      name: "Programming for Problem Solving",
      year: "1st Year",
    },
    {
      name: "Fundamental of Mechanical Engineering",
      year: "1st Year",
    },
    {
      name: "Fundamental of Electronics Engineering",
      year: "1st Year",
    },
    {
      name: "Fundamental of Electrical Engineering",
      year: "1st Year",
    },
    {
      name: "Python",
      year: "2nd Year",
    },
    {
      name: "Data Science",
      year: "2nd Year",
    },
    {
      name: "Artificial Intelligence",
      year: "2nd Year",
    },
    {
      name: "DBMS",
      year: "2nd Year",
    },
    {
      name: "Operating System",
      year: "2nd Year",
    },
    {
      name: "Computer Networks",
      year: "2nd Year",
    },
    {
      name: "Software Engineering",
      year: "2nd Year",
    },
    {
      name: "Machine Learning",
      year: "3rd Year",
    },
  ];

  const filteredSubjects = subjects.filter((subject) =>
    subject.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = (selectedSubject = search) => {
    const foundSubject = subjects.find(
      (item) =>
        item.name.toLowerCase() ===
        selectedSubject.toLowerCase()
    );

    if (!foundSubject) {
      showToast("Subject not found 😅", "warn");
      return;
    }

    navigate(
      `/subject/${encodeURIComponent(
        foundSubject.year
      )}/${encodeURIComponent(foundSubject.name)}`
    );

    setSearch("");
  };

  const stats = [
    {
      icon: <FaBook />,
      number: "200+",
      title: "Study Notes",
    },
    {
      icon: <FaFileAlt />,
      number: "500+",
      title: "PYQs",
    },
    {
      icon: <FaRobot />,
      number: "24/7",
      title: "AI Assistant",
    },
    {
      icon: <FaChartLine />,
      number: "1000+",
      title: "Students",
    },
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 pt-20">
      <div className="max-w-7xl mx-auto">

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Welcome to
            <span className="text-blue-500"> YashVerse</span>
          </h1>

          <p className="text-slate-400 text-lg mt-6 max-w-3xl mx-auto">
           The one platform every AKTU student needs.
          </p>

          {/* Search Bar */}

          <div className="max-w-3xl mx-auto mt-10 relative">

            <div className="relative">

              <input
                type="text"
                placeholder="Search for a subject..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-16 pr-28 py-5 text-white outline-none focus:border-blue-500"
              />

              <FaSearch className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />

              <button
                onClick={() => handleSearch()}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition"
              >
                Search
              </button>

            </div>

            {search && filteredSubjects.length > 0 && (
              <div className="absolute left-0 top-[85px] w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl z-50">

                {filteredSubjects.map((subject, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      handleSearch(subject.name)
                    }
                    className="w-full text-left px-5 py-4 hover:bg-slate-800 transition"
                  >
                    {subject.name}
                  </button>
                ))}

              </div>
            )}

          </div>

          {/* Buttons */}

          <div className="flex flex-col md:flex-row justify-center gap-5 mt-10">

            <Link
              to="/notes"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-semibold transition"
            >
              Explore Notes 📚
            </Link>

            <Link
              to="/pyq"
              className="border border-slate-700 hover:border-blue-500 px-8 py-4 rounded-2xl font-semibold transition"
            >
              Previous Papers 📄
            </Link>

          </div>

        </motion.div>

        {/* Stats */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-4xl text-blue-500 flex justify-center mb-4">
                {item.icon}
              </div>

              <h2 className="text-3xl font-bold">
                {item.number}
              </h2>

              <p className="text-slate-400 mt-2">
                {item.title}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Hero;