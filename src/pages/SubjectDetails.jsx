import { FaBook, FaFilePdf, FaList } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";

function SubjectDetails() {
  const params = useParams();

  const year = params.year || "Unknown Year";
  const subject =
    params.subject || params.subjectName || "Unknown Subject";

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-4">
          {decodeURIComponent(subject)}
        </h1>

        <p className="text-slate-400 text-center mb-12">
          {decodeURIComponent(year)}
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Notes */}

          <Link
            to={`/notes/${encodeURIComponent(
              year
            )}/${encodeURIComponent(subject)}`}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition"
          >
            <FaBook className="text-5xl text-blue-500 mb-5" />

            <h2 className="text-2xl font-bold mb-3">
              Notes
            </h2>

            <p className="text-slate-400 mb-6">
              Study notes for this subject.
            </p>

            <div className="bg-slate-800 rounded-xl py-3 text-center text-green-400 font-semibold">
              Open Notes →
            </div>
          </Link>

          {/* PYQs */}

          <Link
            to={`/pyq/${encodeURIComponent(
              year
            )}/${encodeURIComponent(subject)}`}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-red-500 transition"
          >
            <FaFilePdf className="text-5xl text-red-500 mb-5" />

            <h2 className="text-2xl font-bold mb-3">
              PYQs
            </h2>

            <p className="text-slate-400 mb-6">
              Previous year question papers.
            </p>

            <div className="bg-slate-800 rounded-xl py-3 text-center text-green-400 font-semibold">
              Open PYQs →
            </div>
          </Link>

          {/* Syllabus */}

          <Link
            to={`/syllabus/${encodeURIComponent(
              year
            )}/${encodeURIComponent(subject)}`}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-green-500 transition"
          >
            <FaList className="text-5xl text-green-500 mb-5" />

            <h2 className="text-2xl font-bold mb-3">
              Syllabus
            </h2>

            <p className="text-slate-400 mb-6">
              View syllabus of this subject.
            </p>

            <div className="bg-slate-800 rounded-xl py-3 text-center text-green-400 font-semibold">
              Open Syllabus →
            </div>
          </Link>

        </div>

        <div className="mt-12 text-center">
          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold"
          >
            Back to Home
          </Link>
        </div>

      </div>
    </section>
  );
}

export default SubjectDetails;