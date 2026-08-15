import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUserShield } from "react-icons/fa";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { showToast } from "../utils/toast";

function AdminLogin() {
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

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      console.log("Firebase UID:", user.uid);

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        showToast("User document not found in Firestore.", "error");
        return;
      }

      const data = docSnap.data();

      console.log("Firestore Data:", data);

      if (data.role?.trim().toLowerCase() !== "admin") {
        showToast(`Access Denied! Current Role: ${data.role}`, "error");
        return;
      }

      localStorage.setItem("uid", user.uid);
      localStorage.setItem("name", data.name);
      localStorage.setItem("email", data.email);
      localStorage.setItem("role", data.role);
      sessionStorage.setItem("adminPassword", password);

      showToast("Admin login successful 🚀", "success");

      navigate("/admin");
    } catch (error) {
      console.log(error);

      switch (error.code) {
        case "auth/user-not-found":
          showToast("No account found.", "error");
          break;

        case "auth/wrong-password":
          showToast("Wrong password.", "error");
          break;

        case "auth/invalid-credential":
          showToast("Invalid email or password.", "error");
          break;

        case "auth/invalid-email":
          showToast("Invalid email.", "error");
          break;

        default:
          showToast(error.message, "error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8">

        <div className="flex justify-center mb-6">
          <div className="bg-red-600 p-4 rounded-full">
            <FaUserShield className="text-3xl text-white" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center text-white">
          Admin Login
        </h1>

        <p className="text-slate-400 text-center mt-2">
          Login to YashVerse Admin Panel
        </p>

        <form onSubmit={handleLogin} className="space-y-5 mt-8">

          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-red-500"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-800 text-white rounded-xl border border-slate-700 py-4 pl-12 pr-4 outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-semibold text-white"
          >
            {loading ? "Logging in..." : "Admin Login"}
          </button>

        </form>

        <div className="mt-6 text-center">

          <Link
            to="/login"
            className="text-blue-500 hover:underline"
          >
            Student Login
          </Link>

          <span className="mx-2 text-slate-500">|</span>

          <Link
            to="/faculty/login"
            className="text-blue-500 hover:underline"
          >
            Faculty Login
          </Link>

        </div>

      </div>
    </section>
  );
}

export default AdminLogin;