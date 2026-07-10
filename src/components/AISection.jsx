function AISection() {
  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-white text-center">
          AI Assistant
        </h2>

        <p className="text-gray-400 text-center mt-4">
          Ask doubts, generate notes and summarize PDFs.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-12">

          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8">
            <h3 className="text-2xl text-white font-bold">
              Features
            </h3>

            <ul className="text-gray-300 mt-4 space-y-3">
              <li>✅ Explain difficult topics</li>
              <li>✅ Generate notes</li>
              <li>✅ Create quizzes</li>
              <li>✅ Translate Hindi ↔ English</li>
            </ul>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8">
            <h3 className="text-2xl text-white font-bold">
              YashVerse AI
            </h3>

            <div className="mt-4 bg-slate-800 p-4 rounded-xl text-white">
              Explain Operating System in simple words.
            </div>

            <div className="mt-4 bg-blue-600 p-4 rounded-xl text-white">
              Operating System manages hardware and software resources.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AISection;