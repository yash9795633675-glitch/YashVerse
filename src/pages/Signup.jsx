import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

import { auth, db } from "../firebase";

import { createUserWithEmailAndPassword } from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";
import { showToast } from "../utils/toast";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      showToast("Please fill all fields", "warn");
      return;
    }

    if (password.length < 6) {
      showToast("Password must be at least 6 characters", "warn");
      return;
    }

    try {
      setLoading(true);

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: name,
        email: email,
        role: "student",
        status: "pending",
        department: "",
        semester: "",
        profilePhoto: "",
        createdAt: serverTimestamp(),
      });

      showToast("Account created successfully 🚀", "success");

      navigate("/login");
    } catch (error) {
      console.log(error);

      if (error.code === "auth/email-already-in-use") {
        showToast("Email already exists.", "error");
      } else if (error.code === "auth/invalid-email") {
        showToast("Invalid Email.", "error");
      } else if (error.code === "auth/weak-password") {
        showToast("Weak Password.", "error");
      } else {
        showToast(error.message, "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-white text-center">
          Create Account 🚀
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Join YashVerse and start learning smarter.
        </p>

        <form
          onSubmit={handleSignup}
          className="mt-8 space-y-5"
        >

          <div className="relative">
            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-xl text-white font-semibold"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-500"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Signup;