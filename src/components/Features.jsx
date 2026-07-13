import { Link } from "react-router-dom";

import {
  FaBook,
  FaFileAlt,
  FaCalculator,
  FaCalendarAlt,
  FaUser,
  FaChartLine,
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaBook />,
      title: "Notes",
      desc: "Access study notes easily.",
      link: "/notes",
    },

    {
      icon: <FaFileAlt />,
      title: "PYQs",
      desc: "Previous year question papers.",
      link: "/pyq",
    },

    {
      icon: <FaCalculator />,
      title: "SGPA Calculator",
      desc: "Calculate your semester SGPA.",
      link: "/sgpa",
    },

    {
      icon: <FaCalendarAlt />,
      title: "Study Planner",
      desc: "Plan your daily study schedule.",
      link: "/study-planner",
    },

    {
      icon: <FaUser />,
      title: "Profile",
      desc: "Manage your account.",
      link: "/profile",
    },

    {
      icon: <FaChartLine />,
      title: "Dashboard",
      desc: "Track your progress.",
      link: "/dashboard",
    },
  ];

  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Features 🚀
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-4xl text-blue-500 mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>

              <p className="text-slate-400">
                {feature.desc}
              </p>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;