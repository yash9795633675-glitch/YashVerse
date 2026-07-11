import { FaBookOpen, FaDownload } from "react-icons/fa";

function Notes() {
  const notes = [
    {
      year: "1st Year",
      subjects: [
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
      ],
    },

    {
      year: "2nd Year",
      subjects: [
        "DBMS",
        "Operating System",
        "Data Structures",
        "Python",
        "JavaScript",
        "Computer Networks",
        "Software Engineering",
        "Data Science",
        "Artificial Intelligence",
      ],
    },

    {
      year: "3rd Year",
      subjects: [
        "Machine Learning",
        "Artificial Intelligence",
        "Computer Networks",
      ],
    },

    {
      year: "4th Year",
      subjects: ["Projects & Placements"],
    },
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">
          Study Notes 📚
        </h1>

        <p className="text-slate-400 text-center mb-10">
          Access year-wise notes for all subjects.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {notes.map((note, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition duration-300"
            >
              <FaBookOpen className="text-4xl text-blue-500 mb-5" />

              <h2 className="text-2xl font-bold mb-5">
                {note.year}
              </h2>

              <div className="space-y-2 mb-6 text-slate-300">
                {note.subjects.map((subject, i) => (
                  <p key={i}>• {subject}</p>
                ))}
              </div>

              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl">
                <FaDownload />
                Download Notes
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Notes;