import { FaFilePdf, FaDownload } from "react-icons/fa";

function PYQ() {
  const pyqs = [
    {
      year: "1st Year",
      papers: [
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
      papers: [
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
      papers: [
        "Machine Learning",
        "Artificial Intelligence",
        "Computer Networks",
      ],
    },

    {
      year: "4th Year",
      papers: [
        "Projects & Placements",
      ],
    },
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-4">
          Previous Year Questions 📄
        </h1>

        <p className="text-slate-400 text-center mb-10">
          Download year-wise previous year question papers.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {pyqs.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition duration-300"
            >

              <FaFilePdf className="text-4xl text-red-500 mb-5" />

              <h2 className="text-2xl font-bold mb-5">
                {item.year}
              </h2>

              <div className="space-y-2 mb-6">

                {item.papers.map((paper, i) => (
                  <p
                    key={i}
                    className="text-slate-300"
                  >
                    • {paper}
                  </p>
                ))}

              </div>

              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl">
                <FaDownload />
                Download PYQs
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PYQ;