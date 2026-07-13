import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { FaGoogle, FaGithub } from "react-icons/fa";

import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      localStorage.setItem("email", user.email);

      const savedName = localStorage.getItem("name");

      if (!savedName) {
        localStorage.setItem(
          "name",
          user.email.split("@")[0]
        );
      }

      alert("Login successful 🚀");

      navigate("/");
    } catch (error) {
      alert("Invalid email or password ❌");
      console.log(error);
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Welcome Back 👋
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Login to continue to YashVerse
        </p>

        <form className="space-y-5" onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-5 py-4 text-white outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl text-white font-semibold transition"
          >
            Login
          </button>

        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="h-[1px] bg-slate-700 flex-1"></div>
          <span className="text-slate-400 text-sm">OR</span>
          <div className="h-[1px] bg-slate-700 flex-1"></div>
        </div>

        <div className="space-y-4">

          <button className="w-full border border-slate-700 py-3 rounded-xl flex items-center justify-center gap-3 text-white hover:bg-slate-800">
            <FaGoogle />
            Continue with Google
          </button>

          <button className="w-full border border-slate-700 py-3 rounded-xl flex items-center justify-center gap-3 text-white hover:bg-slate-800">
            <FaGithub />
            Continue with GitHub
          </button>

        </div>

        <p className="text-center text-slate-400 mt-8">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500">
            Sign Up
          </Link>
        </p>

      </div>

    </section>
  );
}

export default Login;