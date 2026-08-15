import { useState, useEffect, useMemo } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

import {
  FaBook,
  FaFileAlt,
  FaRobot,
  FaCalculator,
  FaFire,
  FaCalendarAlt,
  FaUserCircle,
  FaSignOutAlt,
  FaBullhorn,
  FaCheckCircle,
  FaClipboardList,
} from "react-icons/fa";
import { showToast } from "../utils/toast";

import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const name = localStorage.getItem("name") || "Student";
  const email = localStorage.getItem("email");

  const [tasks, setTasks] = useState([]);
  const [streak, setStreak] = useState(0);

  const [announcements, setAnnouncements] = useState([]);
  const [assignments, setAssignments] = useState([]);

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

    fetchAnnouncements();
    fetchAssignments();
  }, [email]);

  const fetchAnnouncements = async () => {
    const snapshot = await getDocs(
      collection(db, "announcements")
    );

    const arr = [];

    snapshot.forEach((doc) => {
      arr.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    setAnnouncements(arr);
  };

  const fetchAssignments = async () => {
    const snapshot = await getDocs(
      collection(db, "assignments")
    );

    const arr = [];

    snapshot.forEach((doc) => {
      arr.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    setAssignments(arr);
  };

  const handleLogout = () => {
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("branch");
    localStorage.removeItem("college");
    localStorage.removeItem("year");

    showToast("Logged out successfully 👋", "info");

    navigate("/login");
  };

  const noteCount = useMemo(() => {
    return JSON.parse(localStorage.getItem(`notes_${email}`) || "[]").length;
  }, [email]);

  const pyqCount = useMemo(() => {
    return JSON.parse(localStorage.getItem(`pyqs_${email}`) || "[]").length;
  }, [email]);

  const cards = [
    {
      icon: <FaBook />,
      title: "Saved Notes",
      desc: "Access your saved note library.",
      path: "/saved-notes",
    },
    {
      icon: <FaFileAlt />,
      title: "Saved PYQs",
      desc: "Review past papers quickly.",
      path: "/saved-pyqs",
    },
    {
      icon: <FaRobot />,
      title: "AI Assistant",
      desc: "Ask YashVerse for help.",
      path: "/",
    },
    {
      icon: <FaCalculator />,
      title: "SGPA Calculator",
      desc: "Estimate your semester score.",
      path: "/sgpa",
    },
    {
      icon: <FaFire />,
      title: "Study Streak",
      desc: `${streak} days active`,
      path: "/dashboard",
    },
    {
      icon: <FaCalendarAlt />,
      title: "Today's Tasks",
      desc: `${tasks.length} tasks pending`,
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
                {/* Announcements */}

        <div className="mt-14 bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-6">
            📢 Latest Announcements
          </h2>

          {announcements.length === 0 ? (

            <p className="text-slate-400">
              No announcements available.
            </p>

          ) : (

            <div className="space-y-5">

              {announcements.map((item) => (

                <div
                  key={item.id}
                  className="bg-slate-800 rounded-2xl p-5 border border-slate-700"
                >

                  <h3 className="text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 mt-2">
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Assignments */}

        <div className="mt-14 bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-6">
            📝 Assignments
          </h2>

          {assignments.length === 0 ? (

            <p className="text-slate-400">
              No assignments available.
            </p>

          ) : (

            <div className="space-y-5">

              {assignments.map((item) => (

                <div
                  key={item.id}
                  className="bg-slate-800 rounded-2xl p-5 border border-slate-700 flex justify-between items-center"
                >

                  <div>

                    <h3 className="text-xl font-bold">
                      {item.title}
                    </h3>

                    <p className="text-slate-400 mt-1">
                      Subject : {item.subject}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-red-400">
                      Deadline
                    </p>

                    <p>
                      {item.deadline}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </section>

  );

}

export default Dashboard;