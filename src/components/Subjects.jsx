import { Link } from "react-router-dom";

function Subjects() {
  const subjects = [
    {
      name: "Engineering Mathematics 1",
      icon: "📘",
    },

    {
      name: "Programming for Problem Solving",
      icon: "💻",
    },

    {
      name: "Engineering Physics",
      icon: "⚛️",
    },

    {
      name: "Engineering Chemistry",
      icon: "🧪",
    },

    {
      name: "Python",
      icon: "🐍",
    },

    {
      name: "Data Science",
      icon: "📊",
    },
  ];

  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-white mb-3">
          Trending Subjects 📚
        </h2>

        <p className="text-center text-slate-400 mb-12">
          Open notes, PYQs and syllabus quickly.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {subjects.map((subject, index) => (
            <Link
              key={index}
              to={`/subject/${encodeURIComponent(subject.name)}`}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-6xl mb-5">
                {subject.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {subject.name}
              </h3>

              <p className="text-slate-400">
                Notes • PYQs • Syllabus
              </p>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Subjects;