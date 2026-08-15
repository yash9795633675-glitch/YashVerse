import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { showToast } from "../utils/toast";
import { ensureSubjectExists } from "../utils/subjectUtils";
import {
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../firebase";
import {
  FaHome,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaFileAlt,
  FaUpload,
  FaBullhorn,
  FaTasks,
  FaLayerGroup,
  FaCog,
  FaSignOutAlt,
  FaSearch,
  FaPlus,
  FaTrash,
  FaCheck,
} from "react-icons/fa";

function Admin() {
  const [active, setActive] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [files, setFiles] = useState([]);

  const [subjectName, setSubjectName] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [announcementTitle, setAnnouncementTitle] = useState("");
  const [newFacultyName, setNewFacultyName] = useState("");
  const [newFacultyEmail, setNewFacultyEmail] = useState("");
  const [newFacultyPassword, setNewFacultyPassword] = useState("");
  const [announcementDesc, setAnnouncementDesc] = useState("");
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [assignmentSubject, setAssignmentSubject] = useState("");
  const [assignmentDeadline, setAssignmentDeadline] = useState("");

  const [noteYear, setNoteYear] = useState("1st Year");
  const [noteSubject, setNoteSubject] = useState("");
  const [noteUnit, setNoteUnit] = useState("");
  const [noteLink, setNoteLink] = useState("");

  const [pyqYear, setPyqYear] = useState("1st Year");
  const [pyqSubject, setPyqSubject] = useState("");
  const [pyqUnit, setPyqUnit] = useState("Unit 1");
  const [pyqExam, setPyqExam] = useState("");
  const [pyqLink, setPyqLink] = useState("");

  const [syYear, setSyYear] = useState("1st Year");
  const [sySubject, setSySubject] = useState("");
  const [syUnit, setSyUnit] = useState("Unit 1");
  const [syLink, setSyLink] = useState("");

  const subjectOptions = Array.from(
    new Set(subjects.map((item) => item.subjectName).filter(Boolean))
  );

  const menus = [
    { name: "Dashboard", icon: <FaHome /> },
    { name: "Students", icon: <FaUserGraduate /> },
    { name: "Faculty", icon: <FaChalkboardTeacher /> },
    { name: "Subjects", icon: <FaLayerGroup /> },
    { name: "Notes", icon: <FaBook /> },
    { name: "PYQs", icon: <FaFileAlt /> },
    { name: "Syllabus", icon: <FaUpload /> },
    { name: "Assignments", icon: <FaTasks /> },
    { name: "Announcements", icon: <FaBullhorn /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  useEffect(() => {
    fetchStudents();
    fetchFaculty();
    fetchSubjects();
    fetchFiles();
  }, []);

  async function fetchStudents() {
    const snapshot = await getDocs(collection(db, "users"));
    const arr = [];
    snapshot.forEach((docItem) => {
      const data = docItem.data();
      if (data.role === "student") {
        arr.push({ id: docItem.id, ...data });
      }
    });
    setStudents(arr);
  };

  async function fetchFaculty() {
    const snapshot = await getDocs(collection(db, "users"));
    const arr = [];
    snapshot.forEach((docItem) => {
      const data = docItem.data();
      if (data.role === "faculty") {
        arr.push({ id: docItem.id, ...data });
      }
    });
    setFaculty(arr);
  }

  const addFaculty = async () => {
    if (!newFacultyName || !newFacultyEmail || !newFacultyPassword) {
      showToast("Please fill all fields", "warn");
      return;
    }

    if (newFacultyPassword.length < 6) {
      showToast("Password must be at least 6 characters", "warn");
      return;
    }

    setLoading(true);

    try {
      const newUserCredential = await createUserWithEmailAndPassword(
        auth,
        newFacultyEmail,
        newFacultyPassword
      );

      const newUser = newUserCredential.user;

      await setDoc(doc(db, "users", newUser.uid), {
        uid: newUser.uid,
        name: newFacultyName,
        email: newFacultyEmail,
        role: "faculty",
        approved: true,
        status: "approved",
        createdAt: serverTimestamp(),
      });

      const adminEmail = localStorage.getItem("email");
      const adminPassword = sessionStorage.getItem("adminPassword");

      if (adminEmail && adminPassword) {
        await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
      } else {
        showToast("Faculty created, but admin session could not be restored. Please login again.", "warn");
      }

      setNewFacultyName("");
      setNewFacultyEmail("");
      setNewFacultyPassword("");
      fetchFaculty();
      showToast("Faculty account created successfully.", "success");
    } catch (error) {
      console.log(error);
        if (error.code === "auth/email-already-in-use") {
        showToast("Email already exists.", "error");
      } else {
        showToast(error.message || "Failed to create faculty account.", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  async function fetchSubjects() {
    const snapshot = await getDocs(collection(db, "subjects"));
    const arr = [];
    snapshot.forEach((docItem) => {
      arr.push({ id: docItem.id, ...docItem.data() });
    });
    setSubjects(arr);
  }

  async function fetchFiles() {
    const snapshot = await getDocs(collection(db, "files"));
    const arr = [];
    snapshot.forEach((docItem) => {
      arr.push({ id: docItem.id, ...docItem.data() });
    });
    setFiles(arr);
    setLoading(false);
  }

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.clear();
    sessionStorage.removeItem("adminPassword");
    window.location.href = "/admin/login";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="min-h-screen flex">
        <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6 relative">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-blue-500">YashVerse</h1>
            <p className="text-slate-400 mt-2">Admin Control Center</p>
          </div>

          <div className="space-y-2">
            {menus.map((menu) => (
              <button
                key={menu.name}
                onClick={() => setActive(menu.name)}
                className={`w-full flex items-center gap-4 rounded-3xl px-5 py-4 text-left transition ${
                  active === menu.name
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800"
                }`}>
                <span className="text-xl">{menu.icon}</span>
                <span>{menu.name}</span>
              </button>
            ))}
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 hover:bg-red-700 rounded-3xl py-3 flex items-center justify-center gap-3 text-white">
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-4xl font-bold">{active === "Dashboard" ? "Admin Dashboard" : active}</h2>
                <p className="text-slate-400 mt-2">Manage users, content, and learning resources from one central panel.</p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-80">
                  <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search users, subjects, or uploads"
                    className="w-full bg-slate-900 border border-slate-800 rounded-3xl pl-12 pr-4 py-3 outline-none text-slate-100"
                  />
                </div>

                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 rounded-3xl px-5 py-3 flex items-center gap-2 text-white">
                  <FaSignOutAlt /> Sign Out
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-blue-500"><FaUserGraduate /></span>
                  <span className="text-slate-400 text-sm">Students</span>
                </div>
                <p className="text-5xl font-bold mt-6">{students.length}</p>
                <p className="text-slate-400 mt-2">Active student accounts</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-green-500"><FaChalkboardTeacher /></span>
                  <span className="text-slate-400 text-sm">Faculty</span>
                </div>
                <p className="text-5xl font-bold mt-6">{faculty.length}</p>
                <p className="text-slate-400 mt-2">Approved instructors</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-purple-500"><FaLayerGroup /></span>
                  <span className="text-slate-400 text-sm">Subjects</span>
                </div>
                <p className="text-5xl font-bold mt-6">{subjects.length}</p>
                <p className="text-slate-400 mt-2">Courses available</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-orange-500"><FaFileAlt /></span>
                  <span className="text-slate-400 text-sm">Files</span>
                </div>
                <p className="text-5xl font-bold mt-6">{files.length}</p>
                <p className="text-slate-400 mt-2">Notes, PYQs, syllabus</p>
              </div>
            </div>

            {active === "Dashboard" && (
              <div className="mt-10 grid gap-6">
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  <button
                    onClick={() => setActive("Students")}
                    className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-left hover:border-blue-500 transition">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">Students</h3>
                        <p className="text-slate-400 mt-2">Review and manage registered students.</p>
                      </div>
                      <FaUserGraduate className="text-3xl text-blue-500" />
                    </div>
                  </button>

                  <button
                    onClick={() => setActive("Faculty")}
                    className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-left hover:border-green-500 transition">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">Faculty</h3>
                        <p className="text-slate-400 mt-2">Approve pending faculty and manage access.</p>
                      </div>
                      <FaChalkboardTeacher className="text-3xl text-green-500" />
                    </div>
                  </button>

                  <button
                    onClick={() => setActive("Subjects")}
                    className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-left hover:border-purple-500 transition">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">Subjects</h3>
                        <p className="text-slate-400 mt-2">Add new course and manage subjects.</p>
                      </div>
                      <FaLayerGroup className="text-3xl text-purple-500" />
                    </div>
                  </button>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                  <h3 className="text-2xl font-bold">Quick overview</h3>
                  <p className="text-slate-400 mt-3">
                    Use the sidebar to access all admin controls. Search updates results across tables and subjects instantly.
                  </p>
                </div>
              </div>
            )}

            {active === "Students" && (
              <div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-slate-800">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
                  <div>
                    <h3 className="text-3xl font-bold">Students Management</h3>
                    <p className="text-slate-400 mt-2">View, search, and remove student accounts.</p>
                  </div>
                  <span className="inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white">
                    Total: {students.length}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-700 text-sm">
                    <thead>
                      <tr className="text-slate-400 uppercase tracking-wide text-xs">
                        <th className="py-4 text-left">Name</th>
                        <th className="py-4 text-left">Email</th>
                        <th className="py-4 text-left">Role</th>
                        <th className="py-4 text-left">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {students
                        .filter((student) =>
                          student.name?.toLowerCase().includes(search.toLowerCase()) &&
                          student.email?.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((student) => (
                          <tr key={student.id} className="hover:bg-slate-800 transition">
                            <td className="py-4">{student.name}</td>
                            <td>{student.email}</td>
                            <td>
                              <span className="inline-flex rounded-full bg-blue-600 px-3 py-1 text-sm text-white">
                                {student.role}
                              </span>
                            </td>
                            <td>
                              <button
                                onClick={async () => {
                                  if (window.confirm("Delete Student ?")) {
                                    await deleteDoc(doc(db, "users", student.id));
                                    fetchStudents();
                                  }
                                }}
                                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-2xl flex items-center gap-2 text-sm">
                                <FaTrash /> Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {active === "Faculty" && (
              <div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-slate-800">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
                  <div>
                    <h3 className="text-3xl font-bold">Faculty Management</h3>
                    <p className="text-slate-400 mt-2">Create new faculty accounts, approve pending users, and manage roles.</p>
                  </div>
                  <span className="inline-flex rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white">
                    Total: {faculty.length}
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-3 mb-8">
                  <input
                    type="text"
                    placeholder="Faculty Name"
                    value={newFacultyName}
                    onChange={(e) => setNewFacultyName(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3 outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Faculty Email"
                    value={newFacultyEmail}
                    onChange={(e) => setNewFacultyEmail(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3 outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={newFacultyPassword}
                    onChange={(e) => setNewFacultyPassword(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3 outline-none"
                  />
                </div>

                <button
                  onClick={addFaculty}
                  disabled={loading}
                  className="mb-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-3xl text-white font-semibold"
                >
                  {loading ? "Creating Faculty..." : "Add Faculty"}
                </button>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-700 text-sm">
                    <thead>
                      <tr className="text-slate-400 uppercase tracking-wide text-xs">
                        <th className="py-4 text-left">Name</th>
                        <th className="py-4 text-left">Email</th>
                        <th className="py-4 text-left">Status</th>
                        <th className="py-4 text-left">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {faculty
                        .filter((teacher) =>
                          teacher.name?.toLowerCase().includes(search.toLowerCase()) &&
                          teacher.email?.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((teacher) => (
                          <tr key={teacher.id} className="hover:bg-slate-800 transition">
                            <td className="py-4">{teacher.name}</td>
                            <td>{teacher.email}</td>
                            <td>
                              {teacher.approved ? (
                                <span className="inline-flex rounded-full bg-green-600 px-3 py-1 text-sm text-white">Approved</span>
                              ) : (
                                <span className="inline-flex rounded-full bg-yellow-600 px-3 py-1 text-sm text-white">Pending</span>
                              )}
                            </td>
                            <td className="flex flex-wrap gap-3 py-4">
                              {!teacher.approved && (
                                <button
                                  onClick={async () => {
                                    await updateDoc(doc(db, "users", teacher.id), { approved: true });
                                    fetchFaculty();
                                  }}
                                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-2xl flex items-center gap-2 text-sm">
                                  <FaCheck /> Approve
                                </button>
                              )}
                              <button
                                onClick={async () => {
                                  if (window.confirm("Delete Faculty ?")) {
                                    await deleteDoc(doc(db, "users", teacher.id));
                                    fetchFaculty();
                                  }
                                }}
                                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-2xl flex items-center gap-2 text-sm">
                                <FaTrash /> Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {active === "Subjects" && (
              <div className="mt-10 space-y-8">
                <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
                    <div>
                      <h3 className="text-3xl font-bold">Subject Management</h3>
                      <p className="text-slate-400 mt-2">Create and manage academic subjects.</p>
                    </div>
                    <span className="inline-flex rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white">
                      Total: {subjects.length}
                    </span>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <input
                      type="text"
                      placeholder="Subject Name"
                      value={subjectName}
                      onChange={(e) => setSubjectName(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Branch"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3 outline-none"
                    />
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    >
                      <option value="">Select Year</option>
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    >
                      <option value="">Semester</option>
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                      <option>4</option>
                      <option>5</option>
                      <option>6</option>
                      <option>7</option>
                      <option>8</option>
                    </select>
                  </div>
                  <button
                    onClick={async () => {
                      if (!subjectName || !branch || !year || !semester) {
                        showToast("Please fill all fields", "warn");
                        return;
                      }
                      await addDoc(collection(db, "subjects"), {
                        subjectName,
                        branch,
                        year,
                        semester,
                        createdAt: serverTimestamp(),
                      });
                      setSubjectName("");
                      setBranch("");
                      setYear("");
                      setSemester("");
                      fetchSubjects();
                    }}
                    className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-3xl flex items-center gap-3"
                  >
                    <FaPlus /> Add Subject
                  </button>
                </div>

                <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
                  <h3 className="text-3xl font-bold mb-6">All Subjects</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-700 text-sm">
                      <thead>
                        <tr className="text-slate-400 uppercase tracking-wide text-xs">
                          <th className="py-4 text-left">Subject</th>
                          <th className="py-4 text-left">Branch</th>
                          <th className="py-4 text-left">Year</th>
                          <th className="py-4 text-left">Semester</th>
                          <th className="py-4 text-left">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {subjects
                          .filter((item) => item.subjectName?.toLowerCase().includes(search.toLowerCase()))
                          .map((item) => (
                            <tr key={item.id} className="hover:bg-slate-800 transition">
                              <td className="py-4">{item.subjectName}</td>
                              <td>{item.branch}</td>
                              <td>{item.year}</td>
                              <td>{item.semester}</td>
                              <td>
                                <button
                                  onClick={async () => {
                                    if (window.confirm("Delete Subject ?")) {
                                      await deleteDoc(doc(db, "subjects", item.id));
                                      fetchSubjects();
                                    }
                                  }}
                                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-2xl flex items-center gap-2 text-sm"
                                >
                                  <FaTrash /> Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {active === "Notes" && (
              <div className="mt-10 space-y-8">
                <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
                    <div>
                      <h3 className="text-3xl font-bold">Notes Management</h3>
                      <p className="text-slate-400 mt-2">Upload and manage study notes.</p>
                    </div>
                    <span className="inline-flex rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white">
                      Total: {files.filter((f) => f.type === "Notes").length}
                    </span>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <select
                      value={noteYear}
                      onChange={(e) => setNoteYear(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                    <div className="relative">
                      <input
                        placeholder="Subject"
                        value={noteSubject}
                        onChange={(e) => setNoteSubject(e.target.value)}
                        className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3 w-full"
                      />
                      {noteSubject && (
                        <div className="absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded-2xl bg-slate-800 border border-slate-700 shadow-xl">
                          {subjectOptions
                            .filter((option) =>
                              option.toLowerCase().includes(noteSubject.toLowerCase())
                            )
                            .slice(0, 6)
                            .map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setNoteSubject(option)}
                                className="w-full px-4 py-3 text-left text-slate-200 hover:bg-slate-700"
                              >
                                {option}
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                    <input
                      value={noteUnit}
                      onChange={(e) => setNoteUnit(e.target.value)}
                      placeholder="Unit (Unit-1)"
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    />
                    <input
                      value={noteLink}
                      onChange={(e) => setNoteLink(e.target.value)}
                      placeholder="Google Drive Link"
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    />
                  </div>
                  <button
                    onClick={async () => {
                      if (!noteYear || !noteSubject || !noteUnit || !noteLink) {
                        showToast("Please fill all fields", "warn");
                        return;
                      }
                      await ensureSubjectExists({
                        subjectName: noteSubject,
                        year: noteYear,
                        addedBy: "Admin",
                        role: "admin",
                      });

                      await addDoc(collection(db, "files"), {
                        type: "Notes",
                        year: noteYear,
                        subject: noteSubject,
                        unit: noteUnit,
                        link: noteLink,
                        uploadedBy: "Admin",
                        role: "admin",
                        createdAt: serverTimestamp(),
                      });
                      setNoteSubject("");
                      setNoteUnit("");
                      setNoteLink("");
                      fetchFiles();
                      showToast("Notes uploaded", "success");
                    }}
                    className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-3xl flex items-center gap-3"
                  >
                    <FaUpload /> Upload Notes
                  </button>
                </div>

                <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
                  <h3 className="text-3xl font-bold mb-6">Uploaded Notes</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-700 text-sm">
                      <thead>
                        <tr className="text-slate-400 uppercase tracking-wide text-xs">
                          <th className="py-4 text-left">Subject</th>
                          <th className="py-4 text-left">Year</th>
                          <th className="py-4 text-left">Unit</th>
                          <th className="py-4 text-left">Uploaded By</th>
                          <th className="py-4 text-left">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {files
                          .filter((file) => file.type === "Notes")
                          .map((file) => (
                            <tr key={file.id} className="hover:bg-slate-800 transition">
                              <td className="py-4">{file.subject}</td>
                              <td>{file.year}</td>
                              <td>{file.unit}</td>
                              <td>{file.uploadedBy}</td>
                              <td className="flex flex-wrap gap-3 py-4">
                                <a
                                  href={file.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="bg-green-600 px-4 py-2 rounded-2xl text-sm"
                                >
                                  Open
                                </a>
                                <button
                                  onClick={async () => {
                                    if (window.confirm("Delete Note ?")) {
                                      await deleteDoc(doc(db, "files", file.id));
                                      fetchFiles();
                                    }
                                  }}
                                  className="bg-red-600 px-4 py-2 rounded-2xl text-sm"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {active === "PYQs" && (
              <div className="mt-10 space-y-8">
                <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
                    <div>
                      <h3 className="text-3xl font-bold">PYQ Management</h3>
                      <p className="text-slate-400 mt-2">Upload question papers for every exam year.</p>
                    </div>
                    <span className="inline-flex rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white">
                      Total: {files.filter((f) => f.type === "PYQ").length}
                    </span>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <select
                      value={pyqYear}
                      onChange={(e) => setPyqYear(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                    <div className="relative">
                      <input
                        value={pyqSubject}
                        onChange={(e) => setPyqSubject(e.target.value)}
                        placeholder="Subject"
                        className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3 w-full"
                      />
                      {pyqSubject && (
                        <div className="absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded-2xl bg-slate-800 border border-slate-700 shadow-xl">
                          {subjectOptions
                            .filter((option) =>
                              option.toLowerCase().includes(pyqSubject.toLowerCase())
                            )
                            .slice(0, 6)
                            .map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setPyqSubject(option)}
                                className="w-full px-4 py-3 text-left text-slate-200 hover:bg-slate-700"
                              >
                                {option}
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                    <select
                      value={pyqUnit}
                      onChange={(e) => setPyqUnit(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    >
                      <option>Unit 1</option>
                      <option>Unit 2</option>
                      <option>Unit 3</option>
                      <option>Unit 4</option>
                      <option>Unit 5</option>
                    </select>
                    <input
                      value={pyqExam}
                      onChange={(e) => setPyqExam(e.target.value)}
                      placeholder="Exam Year (2025)"
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    />
                    <input
                      value={pyqLink}
                      onChange={(e) => setPyqLink(e.target.value)}
                      placeholder="Google Drive Link"
                      className="bg-slate-800 border border-slate-700 rounded-3xl px-4 py-3"
                    />
                  </div>
                  <button
                    onClick={async () => {
                      if (!pyqYear || !pyqSubject || !pyqUnit || !pyqExam || !pyqLink) {
                        showToast("Please fill all fields", "warn");
                        return;
                      }
                      await ensureSubjectExists({
                        subjectName: pyqSubject,
                        year: pyqYear,
                        addedBy: "Admin",
                        role: "admin",
                      });

                      await addDoc(collection(db, "files"), {
                        type: "PYQ",
                        year: pyqYear,
                        subject: pyqSubject,
                        unit: pyqUnit,
                        examYear: pyqExam,
                        link: pyqLink,
                        uploadedBy: "Admin",
                        role: "admin",
                        createdAt: serverTimestamp(),
                      });
                      setPyqSubject("");
                      setPyqExam("");
                      setPyqLink("");
                      setPyqUnit("Unit 1");
                      fetchFiles();
                      showToast("PYQ uploaded", "success");
                    }}
                    className="mt-6 bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-3xl"
                  >
                    Upload PYQ
                  </button>
                </div>
                <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
                  <h3 className="text-3xl font-bold mb-6">Uploaded PYQs</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-700 text-sm">
                      <thead>
                        <tr className="text-slate-400 uppercase tracking-wide text-xs">
                          <th className="py-4 text-left">Subject</th>
                          <th className="py-4 text-left">Year</th>
                          <th className="py-4 text-left">Exam</th>
                          <th className="py-4 text-left">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {files
                          .filter((f) => f.type === "PYQ")
                          .map((file) => (
                            <tr key={file.id} className="hover:bg-slate-800 transition">
                              <td className="py-4">{file.subject}</td>
                              <td>{file.year}</td>
                              <td>{file.examYear}</td>
                              <td className="flex flex-wrap gap-3 py-4">
                                <a
                                  href={file.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="bg-green-600 px-4 py-2 rounded-2xl text-sm"
                                >
                                  Open
                                </a>
                                <button
                                  onClick={async () => {
                                    await deleteDoc(doc(db, "files", file.id));
                                    fetchFiles();
                                  }}
                                  className="bg-red-600 px-4 py-2 rounded-2xl text-sm"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {active === "Syllabus" && (
              <div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-slate-800">
                <h2 className="text-3xl font-bold mb-6">Syllabus Management</h2>
                <div className="grid gap-4 md:grid-cols-4">
                  <select
                    value={syYear}
                    onChange={(e) => setSyYear(e.target.value)}
                    className="bg-slate-800 p-3 rounded-3xl border border-slate-700"
                  >
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                  </select>
                  <div className="relative">
                    <input
                      value={sySubject}
                      onChange={(e) => setSySubject(e.target.value)}
                      placeholder="Subject"
                      className="bg-slate-800 p-3 rounded-3xl border border-slate-700 w-full"
                    />
                    {sySubject && (
                      <div className="absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded-2xl bg-slate-800 border border-slate-700 shadow-xl">
                        {subjectOptions
                          .filter((option) =>
                            option.toLowerCase().includes(sySubject.toLowerCase())
                          )
                          .slice(0, 6)
                          .map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setSySubject(option)}
                              className="w-full px-4 py-3 text-left text-slate-200 hover:bg-slate-700"
                            >
                              {option}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                  <select
                    value={syUnit}
                    onChange={(e) => setSyUnit(e.target.value)}
                    className="bg-slate-800 p-3 rounded-3xl border border-slate-700"
                  >
                    <option>Unit 1</option>
                    <option>Unit 2</option>
                    <option>Unit 3</option>
                    <option>Unit 4</option>
                    <option>Unit 5</option>
                  </select>
                  <input
                    value={syLink}
                    onChange={(e) => setSyLink(e.target.value)}
                    placeholder="Google Drive Link"
                    className="bg-slate-800 p-3 rounded-3xl border border-slate-700"
                  />
                  <button
                    onClick={async () => {
                      if (!syYear || !sySubject || !syUnit || !syLink) {
                        showToast("Please fill all fields", "warn");
                        return;
                      }
                      await ensureSubjectExists({
                        subjectName: sySubject,
                        year: syYear,
                        addedBy: "Admin",
                        role: "admin",
                      });

                      await addDoc(collection(db, "files"), {
                        type: "Syllabus",
                        year: syYear,
                        subject: sySubject,
                        unit: syUnit,
                        link: syLink,
                        uploadedBy: "Admin",
                        role: "admin",
                        createdAt: serverTimestamp(),
                      });
                      setSySubject("");
                      setSyUnit("Unit 1");
                      setSyLink("");
                      fetchFiles();
                      showToast("Syllabus uploaded", "success");
                    }}
                    className="bg-purple-600 hover:bg-purple-700 rounded-3xl px-6 py-3"
                  >
                    Upload
                  </button>
                </div>
              </div>
            )}

            {active === "Assignments" && (
              <div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-slate-800">
                <h2 className="text-3xl font-bold mb-6">Assignment Management</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  <input
                    value={assignmentTitle}
                    onChange={(e) => setAssignmentTitle(e.target.value)}
                    placeholder="Assignment Title"
                    className="bg-slate-800 p-3 rounded-3xl border border-slate-700"
                  />
                  <input
                    value={assignmentSubject}
                    onChange={(e) => setAssignmentSubject(e.target.value)}
                    placeholder="Subject"
                    className="bg-slate-800 p-3 rounded-3xl border border-slate-700"
                  />
                  <input
                    type="date"
                    value={assignmentDeadline}
                    onChange={(e) => setAssignmentDeadline(e.target.value)}
                    className="bg-slate-800 p-3 rounded-3xl border border-slate-700"
                  />
                </div>
                <button
                  onClick={async () => {
                    if (!assignmentTitle || !assignmentSubject || !assignmentDeadline) {
                      showToast("Please fill all fields", "warn");
                      return;
                    }
                    await addDoc(collection(db, "assignments"), {
                      title: assignmentTitle,
                      subject: assignmentSubject,
                      deadline: assignmentDeadline,
                      uploadedBy: "Admin",
                      createdAt: serverTimestamp(),
                    });
                    setAssignmentTitle("");
                    setAssignmentSubject("");
                    setAssignmentDeadline("");
                    showToast("Assignment added", "success");
                  }}
                  className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-3xl"
                >
                  Create Assignment
                </button>
              </div>
            )}

            {active === "Announcements" && (
              <div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-slate-800">
                <h2 className="text-3xl font-bold mb-6">Announcement Management</h2>
                <input
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  placeholder="Announcement Title"
                  className="w-full bg-slate-800 p-4 rounded-3xl border border-slate-700 mb-4"
                />
                <textarea
                  value={announcementDesc}
                  onChange={(e) => setAnnouncementDesc(e.target.value)}
                  placeholder="Announcement Description"
                  rows={5}
                  className="w-full bg-slate-800 p-4 rounded-3xl border border-slate-700"
                />
                <button
                  onClick={async () => {
                    if (!announcementTitle || !announcementDesc) {
                      showToast("Please fill all fields", "warn");
                      return;
                    }
                    await addDoc(collection(db, "announcements"), {
                      title: announcementTitle,
                      description: announcementDesc,
                      postedBy: "Admin",
                      createdAt: serverTimestamp(),
                    });
                    setAnnouncementTitle("");
                    setAnnouncementDesc("");
                    showToast("Announcement published", "success");
                  }}
                  className="mt-6 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-3xl"
                >
                  Publish Announcement
                </button>
              </div>
            )}

            {active === "Settings" && (
              <div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-slate-800">
                <h2 className="text-3xl font-bold">Settings</h2>
                <div className="mt-6 space-y-4 text-slate-300">
                  <p>✔ Website: <strong>YashVerse</strong></p>
                  <p>✔ Firebase Connected</p>
                  <p>✔ Admin Panel Active</p>
                  <p>✔ Upload System Enabled</p>
                  <p>✔ Notes / PYQ / Syllabus Available</p>
                  <p>✔ Assignment ;& Announcement Workflow Active</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Admin;
