import {
  FaBook,
  FaFileAlt,
  FaRobot,
  FaCalculator,
  FaFire,
  FaCalendarAlt,
} from "react-icons/fa";

function Dashboard() {
  const cards = [
    {
      icon: <FaBook />,
      title: "My Notes",
      desc: "Access all your study notes.",
    },

    {
      icon: <FaFileAlt />,
      title: "Saved PYQs",
      desc: "View previous year papers.",
    },

    {
      icon: <FaRobot />,
      title: "AI Assistant",
      desc: "Ask questions instantly.",
    },

    {
      icon: <FaCalculator />,
      title: "SGPA Calculator",
      desc: "Calculate your semester SGPA.",
    },

    {
      icon: <FaFire />,
      title: "Study Streak",
      desc: "7 Days 🔥",
    },

    {
      icon: <FaCalendarAlt />,
      title: "Today's Tasks",
      desc: "Complete 3 chapters.",
    },
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <h1 className="text-5xl font-bold mb-3">
          Welcome to Dashboard 🚀
        </h1>

        <p className="text-slate-400 mb-10">
          Manage your studies with YashVerse AI.
        </p>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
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

        {/* Progress */}

        <div className="mt-14 bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-6">
            Study Progress 📈
          </h2>

          <div className="w-full bg-slate-800 h-5 rounded-full">
            <div className="bg-blue-500 h-5 rounded-full w-[65%]"></div>
          </div>

          <p className="text-slate-400 mt-4">
            You have completed 65% of your weekly goals.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;