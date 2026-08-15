import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaChalkboardTeacher,
} from "react-icons/fa";

import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";

import { auth, db } from "../firebase";
import { showToast } from "../utils/toast";

function FacultyLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      showToast("Please fill all fields", "warn");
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

      let data = null;

      const userSnap = await getDoc(doc(db, "users", user.uid));
      if (userSnap.exists()) {
        data = userSnap.data();
      }

      if (!data) {
        const usersQuery = query(
          collection(db, "users"),
          where("email", "==", email.trim().toLowerCase())
        );
        const querySnap = await getDocs(usersQuery);
        if (!querySnap.empty) {
          data = querySnap.docs[0].data();
        }
      }

      if (!data) {
        showToast("Faculty account not found.", "error");
        return;
      }

      if (data.role?.trim().toLowerCase() !== "faculty") {
        showToast("Access Denied! Faculty account required.", "error");
        return;
      }

      if (data.approved !== true) {
        showToast("Faculty account is not approved yet. Please contact admin.", "warn");
        return;
      }

      localStorage.setItem("email", data.email);
      localStorage.setItem("name", data.name);
      localStorage.setItem("role", data.role);

      showToast("Faculty login successful 🚀", "success");

      navigate("/faculty/dashboard");

    } catch (error) {
      console.log(error);
      showToast("Invalid email or password", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8">

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 p-4 rounded-full">
            <FaChalkboardTeacher className="text-3xl text-white" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center text-white">
          Faculty Login
        </h1>

        <p className="text-slate-400 text-center mt-3">
          Login to manage YashVerse
        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-5 mt-8"
        >

          <div className="relative">

            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Faculty Email"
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
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl text-white font-semibold transition"
          >
            {loading ? "Logging In..." : "Faculty Login"}
          </button>

        </form>

        <div className="text-center mt-6">

          <Link
            to="/login"
            className="text-blue-500 hover:underline"
          >
            Student Login
          </Link>

          <span className="mx-2 text-slate-500">|</span>

          <Link
            to="/admin/login"
            className="text-blue-500 hover:underline"
          >
            Admin Login
          </Link>

        </div>

      </div>

    </section>
  );
}

export default FacultyLogin;