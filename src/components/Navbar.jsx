function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900/70 backdrop-blur-xl border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-blue-500">
          YashVerse
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">

          <a href="#" className="hover:text-blue-400 transition">
            Home
          </a>

          <a href="#" className="hover:text-blue-400 transition">
            Notes
          </a>

          <a href="#" className="hover:text-blue-400 transition">
            PYQs
          </a>

          <a href="#" className="hover:text-blue-400 transition">
            AI Assistant
          </a>

          <a href="#" className="hover:text-blue-400 transition">
            Dashboard
          </a>

        </div>

        <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl">
          Login
        </button>

      </div>
    </nav>
  );
}

export default Navbar;