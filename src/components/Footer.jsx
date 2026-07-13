import { Link } from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white py-12 px-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Logo */}

        <div>

          <h2 className="text-3xl font-bold text-blue-500 mb-4">
            YashVerse
          </h2>

          <p className="text-slate-400 leading-7">
            Your all-in-one platform for Notes, PYQs,
            SGPA Calculator and AI-powered learning.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-slate-400">

            <Link
              to="/notes"
              className="hover:text-blue-500 transition"
            >
              Notes
            </Link>

            <Link
              to="/pyq"
              className="hover:text-blue-500 transition"
            >
              PYQs
            </Link>

            <Link
              to="/sgpa"
              className="hover:text-blue-500 transition"
            >
              SGPA Calculator
            </Link>

            <Link
              to="/dashboard"
              className="hover:text-blue-500 transition"
            >
              Dashboard
            </Link>

          </div>

        </div>

        {/* Social Links */}
        <div>

          <h3 className="text-xl font-semibold mb-4">
            Connect With Me
          </h3>

          <div className="flex gap-5 text-2xl text-slate-400">

            <a
              href="#"
              className="hover:text-white hover:scale-110 transition"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="hover:text-blue-500 hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="#"
              className="hover:text-pink-500 hover:scale-110 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="hover:text-red-500 hover:scale-110 transition"
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

      </div>

      <div className="text-center text-slate-500 mt-10 border-t border-slate-800 pt-6">
        © {new Date().getFullYear()} YashVerse • Built by Yash Tiwari 🚀
      </div>

    </footer>
  );
}

export default Footer;