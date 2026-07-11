import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaRobot, FaSearch } from "react-icons/fa";

function Hero() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const data = [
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
    "DBMS",
    "Operating System",
    "Data Structures",
    "Python",
    "JavaScript",
    "Computer Networks",
    "Software Engineering",
    "Data Science",
    "Artificial Intelligence",
    "Machine Learning",
    "Projects & Placements",
    "PYQ",
    "SGPA",
    "AI Chatbot",
  ];

  const filteredData = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const handleSearch = (selectedItem = search) => {
    if (selectedItem.trim() === "") return;

    const query = selectedItem.toLowerCase();

    if (
      query.includes("pyq") ||
      query.includes("question") ||
      query.includes("paper")
    ) {
      navigate("/pyq");
    } else if (
      query.includes("sgpa") ||
      query.includes("calculator")
    ) {
      navigate("/sgpa");
    } else if (
      query.includes("ai") ||
      query.includes("chatbot")
    ) {
      navigate("/dashboard");
    } else {
      navigate("/notes");
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white py-24 px-6">
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto text-center relative z-10">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 px-4 py-2 rounded-full mb-8"
        >
          <FaRobot className="text-blue-400" />

          <span>AI Powered Learning Platform</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Study Smarter with
          <br />

          <span className="text-blue-500">
            YashVerse
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-slate-400 text-xl max-w-3xl mx-auto mt-8"
        >
          One Platform. Every AKTU Student Needs.
          <br />
          Access Notes, PYQs, AI Assistant,
          Study Planner, SGPA Calculator and much more.
        </motion.p>

        {/* Search Box */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-col items-center"
        >
          <div className="relative w-full md:w-[700px]">

            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

            <input
              type="text"
              placeholder="Search Notes, PYQs, Subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-5 pl-14 pr-6 outline-none text-lg focus:border-blue-500"
            />

          </div>

          {search && (
            <div className="mt-4 w-full md:w-[700px] bg-slate-900 border border-slate-700 rounded-2xl p-4 text-left">

              {filteredData.length > 0 ? (

                filteredData.map((item, index) => (
                  <p
                    key={index}
                    onClick={() => {
                      setSearch(item);
                      handleSearch(item);
                    }}
                    className="py-2 px-2 hover:bg-slate-800 rounded-lg cursor-pointer"
                  >
                    {item}
                  </p>
                ))

              ) : (

                <p className="text-gray-400">
                  No results found.
                </p>

              )}

            </div>
          )}

        </motion.div>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-5 mt-10"
        >
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold flex items-center gap-2 transition">
            Explore Now

            <FaArrowRight />
          </button>

          <button className="border border-slate-600 px-8 py-4 rounded-xl text-lg hover:bg-slate-800 transition">
            AI Assistant
          </button>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;