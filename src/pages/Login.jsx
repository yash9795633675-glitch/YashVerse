import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaGithub } from "react-icons/fa";

import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase";
import { showToast } from "../utils/toast";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      showToast("Please fill all fields.", "warn");
      return;
    }

    try {
      setLoading(true);

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      const userRef = doc(db, "users", user.uid);

      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        showToast("User data not found.", "error");

        return;
      }

      const userData = userSnap.data();

      if (userData.role !== "student") {
        showToast("This account is not registered as Student.", "error");

        return;
      }

      localStorage.setItem("name", userData.name);

      localStorage.setItem("email", userData.email);

      localStorage.setItem("role", userData.role);

      showToast("Login successful 🎉", "success");

      navigate("/dashboard");
          } catch (error) {
      console.log(error);

      if (error.code === "auth/invalid-credential") {
        showToast("Invalid email or password.", "error");
      } else if (error.code === "auth/user-not-found") {
        showToast("User not found.", "error");
      } else if (error.code === "auth/wrong-password") {
        showToast("Wrong password.", "error");
      } else {
        showToast(error.message, "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Student Login 👨‍🎓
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
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl text-white font-semibold transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="h-[1px] bg-slate-700 flex-1"></div>
          <span className="text-slate-400 text-sm">OR</span>
          <div className="h-[1px] bg-slate-700 flex-1"></div>
        </div>
                <div className="space-y-4">

          <button
            type="button"
            className="w-full border border-slate-700 py-3 rounded-xl flex items-center justify-center gap-3 text-white hover:bg-slate-800"
          >
            <FaGoogle />
            Continue with Google
          </button>

          <button
            type="button"
            className="w-full border border-slate-700 py-3 rounded-xl flex items-center justify-center gap-3 text-white hover:bg-slate-800"
          >
            <FaGithub />
            Continue with GitHub
          </button>

        </div>

        <p className="text-center text-slate-400 mt-8">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500 hover:underline">
            Sign Up
          </Link>
        </p>

        <div className="mt-6 text-center">
          <Link
            to="/faculty/login"
            className="text-sm text-yellow-400 hover:underline block"
          >
            Faculty Login
          </Link>

          <Link
            to="/admin/login"
            className="text-sm text-red-400 hover:underline mt-2 block"
          >
            Admin Login
          </Link>
        </div>

      </div>

    </section>
  );
}

export default Login;