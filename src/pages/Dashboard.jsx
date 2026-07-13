import { useState, useEffect } from "react";

import {
  FaBook,
  FaFileAlt,
  FaRobot,
  FaCalculator,
  FaFire,
  FaCalendarAlt,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const name = localStorage.getItem("name");

  const email = localStorage.getItem("email");

  const [tasks, setTasks] = useState([]);

  const [streak, setStreak] = useState(0);

  useEffect(() => {
    if (!email) return;

    const savedTasks =
      JSON.parse(
        localStorage.getItem(`tasks_${email}`)
      ) || [];

    const savedStreak =
      Number(
        localStorage.getItem(`streak_${email}`)
      ) || 0;

    setTasks(savedTasks);

    setStreak(savedStreak);
  }, [email]);

  const handleLogout = () => {
    localStorage.removeItem("name");
    localStorage.removeItem("email");

    navigate("/login");
  };

  const cards = [
    {
      icon: <FaBook />,
      title: "Saved Notes",
      desc: "Access all your saved notes.",
      path: "/saved-notes",
    },

    {
      icon: <FaFileAlt />,
      title: "Saved PYQs",
      desc: "View saved papers.",
      path: "/saved-pyqs",
    },

    {
      icon: <FaRobot />,
      title: "AI Assistant",
      desc: "Ask questions instantly.",
      path: "/",
    },

    {
      icon: <FaCalculator />,
      title: "SGPA Calculator",
      desc: "Calculate your semester SGPA.",
      path: "/sgpa",
    },

    {
      icon: <FaFire />,
      title: "Study Streak",
      desc: `${streak} Days 🔥`,
      path: "/dashboard",
    },

    {
      icon: <FaCalendarAlt />,
      title: "Today's Tasks",
      desc: `${tasks.length} Tasks Pending`,
      path: "/study-planner",
    },
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">

      <div className="max-w-7xl mx-auto">

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-10 flex justify-between items-center">

          <div className="flex items-center gap-5">

            <FaUserCircle className="text-6xl text-blue-500" />

            <div>

              <h1 className="text-3xl font-bold">
                Welcome, {name} 👋
              </h1>

              <p className="text-slate-400">
                {email}
              </p>

            </div>

          </div>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl flex items-center gap-2"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

        <h2 className="text-4xl font-bold mb-3">
          Dashboard 🚀
        </h2>

        <p className="text-slate-400 mb-10">
          Manage your studies with YashVerse AI.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {cards.map((card, index) => (

            <div
              key={index}
              onClick={() => navigate(card.path)}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-300 cursor-pointer"
            >

              <div className="text-4xl text-blue-500 mb-5">
                {card.icon}
              </div>

              <h2 className="text-2xl font-bold mb-3">
                {card.title}
              </h2>

              <p className="text-slate-400">
                {card.desc}
              </p>

            </div>

          ))}

        </div>

        <div className="mt-14 bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-6">
            Study Progress 📈
          </h2>

          <div className="w-full bg-slate-800 h-5 rounded-full">

            <div
              className="bg-blue-500 h-5 rounded-full"
              style={{
                width: `${Math.min(
                  tasks.length * 20,
                  100
                )}%`,
              }}
            ></div>

          </div>

          <p className="text-slate-400 mt-4">
            You completed {tasks.length} tasks and maintained a{" "}
            {streak}-day streak 🔥
          </p>

        </div>

      </div>

    </section>
  );
}

export default Dashboard;