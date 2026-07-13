import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900/70 backdrop-blur-xl border-b border-slate-700">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* Logo */}

          <Link
            to="/"
            className="text-3xl font-bold text-blue-500"
          >
            YashVerse
          </Link>

          {/* Desktop Navigation */}

          <div className="hidden md:flex gap-8 text-gray-300">

            <Link
              to="/"
              className="hover:text-blue-400 transition"
            >
              Home
            </Link>

            <Link
              to="/notes"
              className="hover:text-blue-400 transition"
            >
              Notes
            </Link>

            <Link
              to="/pyq"
              className="hover:text-blue-400 transition"
            >
              PYQs
            </Link>

            <Link
              to="/syllabus"
              className="hover:text-blue-400 transition"
            >
              Syllabus
            </Link>

            <Link
              to="/dashboard"
              className="hover:text-blue-400 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/profile"
              className="hover:text-blue-400 transition"
            >
              Profile
            </Link>

          </div>

          {/* Desktop Right Side */}

          <div className="hidden md:flex items-center gap-4">

            <Link
              to="/profile"
              className="text-white text-2xl hover:text-blue-400 transition"
            >
              <FaUserCircle />
            </Link>

            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl transition"
            >
              Login
            </Link>

          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-white text-2xl"
          >
            <FaBars />
          </button>

        </div>
      </nav>

      {/* Mobile Sidebar */}

      <div
        className={`fixed top-0 right-0 h-screen w-[280px] bg-slate-900 border-l border-slate-700 z-[100] transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        <div className="flex justify-between items-center p-6 border-b border-slate-700">

          <h2 className="text-2xl font-bold text-blue-500">
            YashVerse
          </h2>

          <button
            onClick={() => setMenuOpen(false)}
            className="text-white text-2xl"
          >
            <FaTimes />
          </button>

        </div>

        <div className="flex flex-col gap-6 p-6 text-lg text-gray-300">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/notes" onClick={() => setMenuOpen(false)}>
            Notes
          </Link>

          <Link to="/pyq" onClick={() => setMenuOpen(false)}>
            PYQs
          </Link>

          <Link to="/syllabus" onClick={() => setMenuOpen(false)}>
            Syllabus
          </Link>

          <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>

          <Link to="/profile" onClick={() => setMenuOpen(false)}>
            Profile
          </Link>

          <Link to="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>

        </div>

      </div>

      {/* Background Overlay */}

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-50"
        ></div>
      )}
    </>
  );
}

export default Navbar;