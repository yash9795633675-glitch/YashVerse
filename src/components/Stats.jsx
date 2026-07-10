function Stats() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="max-w-6xl mx-auto text-center text-white">
        <h2 className="text-4xl font-bold mb-10">
          Trusted By Thousands of Students
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-slate-800 rounded-3xl p-8">
            <h1 className="text-4xl font-bold text-blue-500">15K+</h1>
            <p>Students</p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8">
            <h1 className="text-4xl font-bold text-blue-500">5000+</h1>
            <p>Notes</p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8">
            <h1 className="text-4xl font-bold text-blue-500">1200+</h1>
            <p>PYQs</p>
          </div>

          <div className="bg-slate-800 rounded-3xl p-8">
            <h1 className="text-4xl font-bold text-blue-500">24/7</h1>
            <p>AI Support</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Stats;