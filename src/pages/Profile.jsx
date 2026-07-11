import {
  FaUser,
  FaEnvelope,
  FaGraduationCap,
  FaUniversity,
  FaFire,
} from "react-icons/fa";

function Profile() {
  const user = {
  name: localStorage.getItem("name") || "Guest User",
  email: localStorage.getItem("email") || "guest@example.com",
  branch: "Artificial Intelligence & Machine Learning",
  college: "BBS College of Engineering and Technology",
  year: "1st Year",
  streak: "7 Days 🔥",
};
  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">

          <div className="flex flex-col items-center mb-10">
            <div className="w-32 h-32 rounded-full bg-blue-600 flex items-center justify-center text-5xl font-bold">
              Y
            </div>

            <h1 className="text-4xl font-bold mt-5">
              {user.name}
            </h1>

            <p className="text-slate-400 mt-2">
              {user.branch}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">
              <FaEnvelope className="text-2xl text-blue-500" />
              <div>
                <p className="text-slate-400">Email</p>
                <h2>{user.email}</h2>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">
              <FaGraduationCap className="text-2xl text-blue-500" />
              <div>
                <p className="text-slate-400">Year</p>
                <h2>{user.year}</h2>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">
              <FaUniversity className="text-2xl text-blue-500" />
              <div>
                <p className="text-slate-400">College</p>
                <h2>{user.college}</h2>
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl flex items-center gap-4">
              <FaFire className="text-2xl text-orange-500" />
              <div>
                <p className="text-slate-400">Study Streak</p>
                <h2>{user.streak}</h2>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;