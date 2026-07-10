import { FaEnvelope, FaLock, FaGoogle } from "react-icons/fa";

function Login() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-white text-center">
          Welcome Back 👋
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Login to continue your YashVerse journey.
        </p>

        <form className="mt-8 space-y-5">

          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-xl text-white font-semibold">
            Login
          </button>

          <button
            type="button"
            className="w-full border border-slate-700 py-4 rounded-xl text-white flex items-center justify-center gap-3 hover:bg-slate-800 transition"
          >
            <FaGoogle />
            Continue with Google
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Don&apos;t have an account?
          <span className="text-blue-500 cursor-pointer">
            {" "}Sign Up
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;