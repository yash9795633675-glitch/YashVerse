import { FaFileAlt } from "react-icons/fa";

function SavedPyqs() {
  const email = localStorage.getItem("email");

  const pyqs = JSON.parse(
    localStorage.getItem(`pyqs_${email}`)
  ) || [];

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Saved PYQs 📄
        </h1>

        {pyqs.length === 0 ? (
          <div className="bg-slate-900 p-8 rounded-3xl text-slate-400">
            No saved PYQs yet.
          </div>
        ) : (
          <div className="grid gap-5">

            {pyqs.map((pyq) => (
              <a
                key={pyq.id}
                href={pyq.link}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-blue-500 transition"
              >
                <div className="flex items-center gap-4">

                  <FaFileAlt className="text-red-500 text-3xl" />

                  <div>
                    <h2 className="text-2xl font-bold">
                      {pyq.title}
                    </h2>

                    <p className="text-slate-400">
                      {pyq.unit}
                    </p>
                  </div>

                </div>
              </a>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default SavedPyqs;