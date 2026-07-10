import {
  FaBook,
  FaFileAlt,
  FaRobot,
  FaCalculator,
  FaCalendarAlt,
  FaGraduationCap
} from "react-icons/fa";

function Features() {

  const features = [
    {
      icon: <FaBook />,
      title: "Smart Notes",
      desc: "AKTU handwritten and digital notes for every subject."
    },
    {
      icon: <FaFileAlt />,
      title: "AKTU PYQs",
      desc: "Previous year questions with branch and semester wise access."
    },
    {
      icon: <FaRobot />,
      title: "AI Assistant",
      desc: "24/7 AI powered study help for students."
    },
    {
      icon: <FaCalculator />,
      title: "SGPA Calculator",
      desc: "Calculate your semester performance instantly."
    },
    {
      icon: <FaCalendarAlt />,
      title: "Study Planner",
      desc: "Create smart daily study schedules."
    },
    {
      icon: <FaGraduationCap />,
      title: "AKTU Syllabus",
      desc: "Latest AKTU syllabus available in one place."
    }
  ];


  return (
    <section className="bg-slate-950 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center text-white">
          Everything You Need in 
          <span className="text-blue-500"> YashVerse</span>
        </h2>

        <p className="text-center text-gray-400 mt-4">
          One platform for all AKTU students
        </p>


        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {features.map((item,index)=>(
            
            <div
              key={index}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 transition duration-300"
            >

              <div className="text-blue-500 text-4xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-white text-2xl font-bold">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;