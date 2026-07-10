import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

function Signup() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-white text-center">
          Create Account 🚀
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Join YashVerse and start learning smarter.
        </p>

        <form className="mt-8 space-y-5">

          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-xl text-white font-semibold">
            Create Account
          </button>

        </form>

      </div>
    </div>
  );
}

export default Signup;