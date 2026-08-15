import { useState } from "react";

import {
  FaEnvelope,
  FaGraduationCap,
  FaUniversity,
  FaFire,
  FaEdit,
  FaSignOutAlt,
} from "react-icons/fa";
import { showToast } from "../utils/toast";

function Profile() {
  const [user, setUser] = useState({
    name: localStorage.getItem("name") || "Guest User",

    email:
      localStorage.getItem("email") ||
      "guest@example.com",

    branch:
      localStorage.getItem("branch") ||
      "Artificial Intelligence & Machine Learning",

    college:
      localStorage.getItem("college") ||
      "BBS College of Engineering and Technology",

    year:
      localStorage.getItem("year") ||
      "1st Year",

    streak: "7 Days 🔥",
  });

  const handleEditProfile = () => {
    const newName = prompt(
      "Enter your name:",
      user.name
    );

    const newBranch = prompt(
      "Enter your branch:",
      user.branch
    );

    const newCollege = prompt(
      "Enter your college:",
      user.college
    );

    const newYear = prompt(
      "Enter your year:",
      user.year
    );

    const updatedUser = {
      ...user,
      name: newName || user.name,
      branch: newBranch || user.branch,
      college: newCollege || user.college,
      year: newYear || user.year,
    };

    setUser(updatedUser);

    localStorage.setItem(
      "name",
      updatedUser.name
    );

    localStorage.setItem(
      "branch",
      updatedUser.branch
    );

    localStorage.setItem(
      "college",
      updatedUser.college
    );

    localStorage.setItem(
      "year",
      updatedUser.year
    );

    showToast("Profile updated successfully 🚀", "success");
  };

  const handleLogout = () => {
    localStorage.removeItem("name");
    localStorage.removeItem("email");

    showToast("Logged out successfully 👋", "info");

    window.location.href = "/login";
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

          {/* Profile Header */}

          <div className="flex flex-col items-center mb-10">

            <div className="w-32 h-32 rounded-full bg-blue-600 flex items-center justify-center text-5xl font-bold">
              {user.name
                .charAt(0)
                .toUpperCase()}
            </div>

            <h1 className="text-4xl font-bold mt-5">
              {user.name}
            </h1>

            <div className="text-center mt-2">

              <p className="text-slate-300 font-medium">
                {user.branch}
              </p>

              <p className="text-slate-500 text-sm mt-1">
                {user.year} • {user.college}
              </p>

            </div>

          </div>

          {/* Cards */}

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">

              <FaEnvelope className="text-2xl text-blue-500" />

              <div>
                <p className="text-slate-400">
                  Email
                </p>

                <h2>{user.email}</h2>
              </div>

            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">

              <FaGraduationCap className="text-2xl text-blue-500" />

              <div>
                <p className="text-slate-400">
                  Year
                </p>

                <h2>{user.year}</h2>
              </div>

            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">

              <FaUniversity className="text-2xl text-blue-500" />

              <div>
                <p className="text-slate-400">
                  College
                </p>

                <h2>{user.college}</h2>
              </div>

            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">

              <FaFire className="text-2xl text-orange-500" />

              <div>
                <p className="text-slate-400">
                  Study Streak
                </p>

                <h2>{user.streak}</h2>
              </div>

            </div>

          </div>

          {/* Buttons */}

          <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">

            <button
              onClick={handleEditProfile}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"
            >
              <FaEdit />
              Edit Profile
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Profile;