import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { showToast } from "../utils/toast";
import { ensureSubjectExists } from "../utils/subjectUtils";
import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";

import {
  FaHome,
  FaBook,
  FaFileAlt,
  FaUpload,
  FaBullhorn,
  FaTasks,
  FaLayerGroup,
  FaSignOutAlt,
  FaSearch,
  FaPlus,
  FaTrash,
} from "react-icons/fa";
function FacultyDashboard() {

  const [active, setActive] = useState("Dashboard");
  const facultyName = localStorage.getItem("name") || "Faculty";

  const menus = [

    {
      name: "Dashboard",
      icon: <FaHome />,
    },

    {
      name: "Notes",
      icon: <FaBook />,
    },

    {
      name: "PYQs",
      icon: <FaFileAlt />,
    },
    {
      name: "Syllabus",
      icon: <FaUpload />,
    },

    {
      name: "Subjects",
      icon: <FaLayerGroup />,
    },

    {
      name: "Assignments",
      icon: <FaTasks />,
    },

    {
      name: "Announcements",
      icon: <FaBullhorn />,
    },

    {
      name: "My Uploads",
      icon: <FaUpload />,
    },

  ];

  const [subjects, setSubjects] = useState([]);
  const [files, setFiles] = useState([]);

  const [subjectName, setSubjectName] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [search, setSearch] = useState("");

  const [noteSubject, setNoteSubject] = useState("");
  const [noteYear, setNoteYear] = useState("1st Year");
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
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [assignmentSubject, setAssignmentSubject] = useState("");
  const [assignmentDeadline, setAssignmentDeadline] = useState("");
  const [announceTitle, setAnnounceTitle] = useState("");
  const [announceDesc, setAnnounceDesc] = useState("");

  const subjectOptions = Array.from(
    new Set(subjects.map((item) => item.subjectName).filter(Boolean))
  );

  const fetchSubjects = async () => {

    const snap = await getDocs(collection(db, "subjects"));

    const arr = [];

    snap.forEach((doc) => {

      arr.push({

        id: doc.id,

        ...doc.data(),

      });

    });

    setSubjects(arr);

  };

  const fetchFiles = async () => {

    const snap = await getDocs(collection(db, "files"));

    const arr = [];

    snap.forEach((doc) => {

      arr.push({

        id: doc.id,

        ...doc.data(),

      });

    });

    setFiles(arr);

  };

  useEffect(() => {
    const loadDashboardData = async () => {
      await fetchSubjects();
      await fetchFiles();
    };

    loadDashboardData();
  }, []);

  const handleLogout = async () => {

    await signOut(auth);

    localStorage.clear();

    window.location.href = "/faculty/login";

  };
    return (

    <div className="min-h-screen bg-slate-950 flex text-white">

      {/* Sidebar */}

      <aside className="w-72 bg-slate-900 border-r border-slate-800">

        <div className="p-8">

          <h1 className="text-3xl font-bold text-green-500">

            YashVerse

          </h1>

          <p className="text-slate-400 mt-2">

            Faculty Panel

          </p>

        </div>

        <div className="px-4 space-y-2">

          {

            menus.map((menu)=>(

              <button

                key={menu.name}

                onClick={()=>setActive(menu.name)}

                className={`

                  w-full

                  flex

                  items-center

                  gap-4

                  px-5

                  py-4

                  rounded-xl

                  transition

                  ${

                    active===menu.name

                    ?

                    "bg-green-600"

                    :

                    "hover:bg-slate-800"

                  }

                `}

              >

                <span className="text-xl">

                  {menu.icon}

                </span>

                <span>

                  {menu.name}

                </span>

              </button>

            ))

          }

        </div>

        <div className="absolute bottom-6 left-6 right-6">

          <button

            onClick={handleLogout}

            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl flex items-center justify-center gap-3"

          >

            <FaSignOutAlt />

            Logout

          </button>

        </div>

      </aside>

      {/* Main */}

      <main className="flex-1 p-8">

        {/* Header */}

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-4xl font-bold">

              {active}

            </h2>

            <p className="text-slate-400 mt-2">

              Welcome,

              <span className="text-green-400 ml-2">

                {facultyName}

              </span>

            </p>

          </div>

          <div className="relative">

            <FaSearch

              className="absolute left-4 top-4 text-slate-500"

            />

            <input

              value={search}

              onChange={(e)=>setSearch(e.target.value)}

              placeholder="Search..."

              className="bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-5 py-3 outline-none"

            />

          </div>

        </div>

        {/* Dashboard */}

        {

          active==="Dashboard"

          &&

          (

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

              <div className="bg-slate-900 rounded-2xl p-6">

                <FaBook className="text-4xl text-blue-500"/>

                <h3 className="mt-5 text-slate-400">

                  Total Notes

                </h3>

                <p className="text-5xl font-bold mt-3">

                  {

                    files.filter(

                      f=>f.type==="Notes"

                    ).length

                  }

                </p>

              </div>

              <div className="bg-slate-900 rounded-2xl p-6">

                <FaFileAlt className="text-4xl text-yellow-500"/>

                <h3 className="mt-5 text-slate-400">

                  Total PYQs

                </h3>

                <p className="text-5xl font-bold mt-3">

                  {

                    files.filter(

                      f=>f.type==="PYQ"

                    ).length

                  }

                </p>

              </div>

              <div className="bg-slate-900 rounded-2xl p-6">

                <FaUpload className="text-4xl text-purple-500"/>

                <h3 className="mt-5 text-slate-400">

                  Syllabus

                </h3>

                <p className="text-5xl font-bold mt-3">

                  {

                    files.filter(

                      f=>f.type==="Syllabus"

                    ).length

                  }

                </p>

              </div>

              <div className="bg-slate-900 rounded-2xl p-6">

                <FaLayerGroup className="text-4xl text-green-500"/>

                <h3 className="mt-5 text-slate-400">

                  Subjects

                </h3>

                <p className="text-5xl font-bold mt-3">

                  {subjects.length}

                </p>

              </div>

            </div>

          )

        }
                {/* ================= SUBJECTS ================= */}

        {active === "Subjects" && (

          <div className="mt-10">

            <div className="bg-slate-900 rounded-2xl p-6">

              <h2 className="text-2xl font-bold mb-6">

                Add New Subject

              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

                <input

                  placeholder="Subject Name"

                  value={subjectName}

                  onChange={(e)=>setSubjectName(e.target.value)}

                  className="bg-slate-800 p-3 rounded-xl"

                />

                <input

                  placeholder="Branch"

                  value={branch}

                  onChange={(e)=>setBranch(e.target.value)}

                  className="bg-slate-800 p-3 rounded-xl"

                />

                <select

                  value={year}

                  onChange={(e)=>setYear(e.target.value)}

                  className="bg-slate-800 p-3 rounded-xl"

                >

                  <option value="">Select Year</option>

                  <option>1st Year</option>

                  <option>2nd Year</option>

                  <option>3rd Year</option>

                  <option>4th Year</option>

                </select>

                <select

                  value={semester}

                  onChange={(e)=>setSemester(e.target.value)}

                  className="bg-slate-800 p-3 rounded-xl"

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

                onClick={async()=>{

                  if(!subjectName||!branch||!year||!semester){

                    showToast("Please fill all fields", "warn");

                    return;

                  }

                  await addDoc(

                    collection(db,"subjects"),

                    {

                      subjectName,

                      branch,

                      year,

                      semester,

                      addedBy:facultyName,

                      role:"faculty",

                      createdAt:serverTimestamp()

                    }

                  );

                  setSubjectName("");

                  setBranch("");

                  setYear("");

                  setSemester("");

                  fetchSubjects();

                  showToast("Subject added", "success");

                }}

                className="mt-6 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl flex items-center gap-3"

              >

                <FaPlus />

                Add Subject

              </button>

            </div>

          </div>

        )}

        {/* ================= NOTES ================= */}

        {active==="Notes" && (

          <div className="mt-10 bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-6">

              Upload Notes

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

              <select
                value={noteYear}
                onChange={(e) => setNoteYear(e.target.value)}
                className="bg-slate-800 p-3 rounded-xl"
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>

              <div className="relative">
                <input
                  value={noteSubject}
                  onChange={(e) => setNoteSubject(e.target.value)}
                  placeholder="Subject"
                  className="bg-slate-800 p-3 rounded-xl w-full"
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
                placeholder="Unit"
                className="bg-slate-800 p-3 rounded-xl"
              />

              <input
                value={noteLink}
                onChange={(e) => setNoteLink(e.target.value)}
                placeholder="Google Drive Link"
                className="bg-slate-800 p-3 rounded-xl"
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
                  addedBy: facultyName,
                  role: "faculty",
                });

                await addDoc(collection(db, "files"), {
                  type: "Notes",
                  year: noteYear,
                  subject: noteSubject,
                  unit: noteUnit,
                  link: noteLink,
                  uploadedBy: facultyName,
                  role: "faculty",
                  createdAt: serverTimestamp(),
                });

                setNoteSubject("");
                setNoteUnit("");
                setNoteLink("");
                setNoteYear("1st Year");
                fetchFiles();

                showToast("Notes uploaded", "success");
              }}

              className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"

            >

              Upload Notes

            </button>

          </div>

        )}
                {/* ================= PYQs ================= */}

        {active === "PYQs" && (

          <div className="mt-10 bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-6">

              Upload PYQ

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">

              <select
                value={pyqYear}
                onChange={(e) => setPyqYear(e.target.value)}
                className="bg-slate-800 p-3 rounded-xl"
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
                <option>4th Year</option>
              </select>

              <div className="relative">
                <input
                  value={pyqSubject}
                  onChange={(e) => setPyqSubject(e.target.value)}
                  placeholder="Subject"
                  className="bg-slate-800 p-3 rounded-xl w-full"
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
                className="bg-slate-800 p-3 rounded-xl"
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
                placeholder="Exam Year"
                className="bg-slate-800 p-3 rounded-xl"
              />

              <input
                value={pyqLink}
                onChange={(e) => setPyqLink(e.target.value)}
                placeholder="Google Drive Link"
                className="bg-slate-800 p-3 rounded-xl"
              />

            </div>

            <button
              onClick={async () => {
                if (!pyqYear || !pyqSubject || !pyqLink || !pyqExam || !pyqUnit) {
                  showToast("Please fill all fields", "warn");
                  return;
                }

                await ensureSubjectExists({
                  subjectName: pyqSubject,
                  year: pyqYear,
                  addedBy: facultyName,
                  role: "faculty",
                });

                await addDoc(collection(db, "files"), {
                  type: "PYQ",
                  year: pyqYear,
                  subject: pyqSubject,
                  unit: pyqUnit,
                  examYear: pyqExam,
                  link: pyqLink,
                  uploadedBy: facultyName,
                  role: "faculty",
                  createdAt: serverTimestamp(),
                });

                setPyqSubject("");
                setPyqExam("");
                setPyqLink("");
                setPyqUnit("Unit 1");
                setPyqYear("1st Year");
                fetchFiles();

                showToast("PYQ uploaded", "success");
              }}
              className="mt-6 bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl"
            >
              Upload PYQ

            </button>

          </div>

        )}

        {/* ================= SYLLABUS ================= */}

        {active === "Syllabus" && (

          <div className="mt-10 bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-6">

              Upload Syllabus

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

              <select
                value={syYear}
                onChange={(e) => setSyYear(e.target.value)}
                className="bg-slate-800 p-3 rounded-xl"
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
                  className="bg-slate-800 p-3 rounded-xl w-full"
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
                className="bg-slate-800 p-3 rounded-xl"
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
                className="bg-slate-800 p-3 rounded-xl"
              />

            </div>

            <button
              onClick={async () => {
                if (!syYear || !sySubject || !syLink || !syUnit) {
                  showToast("Please fill all fields", "warn");
                  return;
                }

                await ensureSubjectExists({
                  subjectName: sySubject,
                  year: syYear,
                  addedBy: facultyName,
                  role: "faculty",
                });

                await addDoc(collection(db, "files"), {
                  type: "Syllabus",
                  year: syYear,
                  subject: sySubject,
                  unit: syUnit,
                  link: syLink,
                  uploadedBy: facultyName,
                  role: "faculty",
                  createdAt: serverTimestamp(),
                });

                setSySubject("");
                setSyLink("");
                setSyUnit("Unit 1");
                setSyYear("1st Year");

                showToast("Syllabus uploaded", "success");

              }}

              className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl"

            >

              Upload Syllabus

            </button>

          </div>

        )}

        {/* ================= ASSIGNMENTS ================= */}

        {active === "Assignments" && (

          <div className="mt-10 bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-6">

              Create Assignment

            </h2>

            <input
              value={assignmentTitle}
              onChange={(e) => setAssignmentTitle(e.target.value)}
              placeholder="Assignment Title"
              className="w-full bg-slate-800 p-3 rounded-xl mb-4"
            />

            <input
              value={assignmentSubject}
              onChange={(e) => setAssignmentSubject(e.target.value)}
              placeholder="Subject"
              className="w-full bg-slate-800 p-3 rounded-xl mb-4"
            />

            <input
              type="date"
              value={assignmentDeadline}
              onChange={(e) => setAssignmentDeadline(e.target.value)}
              className="w-full bg-slate-800 p-3 rounded-xl"
            />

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
                  uploadedBy: facultyName,
                  createdAt: serverTimestamp(),
                });

                setAssignmentTitle("");
                setAssignmentSubject("");
                setAssignmentDeadline("");
                showToast("Assignment created", "success");
              }}

              className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl"

            >

              Create Assignment

            </button>

          </div>

        )}

        {/* ================= ANNOUNCEMENTS ================= */}

        {active === "Announcements" && (

          <div className="mt-10 bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-6">

              Publish Announcement

            </h2>

            <input
              value={announceTitle}
              onChange={(e) => setAnnounceTitle(e.target.value)}
              placeholder="Announcement Title"
              className="w-full bg-slate-800 p-3 rounded-xl mb-4"
            />

            <textarea
              value={announceDesc}
              onChange={(e) => setAnnounceDesc(e.target.value)}
              rows="5"
              placeholder="Announcement"
              className="w-full bg-slate-800 p-3 rounded-xl"
            />

            <button
              onClick={async () => {
                if (!announceTitle || !announceDesc) {
                  showToast("Please fill all fields", "warn");
                  return;
                }

                await addDoc(collection(db, "announcements"), {
                  title: announceTitle,
                  description: announceDesc,
                  postedBy: facultyName,
                  createdAt: serverTimestamp(),
                });

                setAnnounceTitle("");
                setAnnounceDesc("");
                showToast("Announcement published", "success");
              }}

              className="mt-6 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl"

            >

              Publish

            </button>

          </div>

        )}
                {/* ================= MY UPLOADS ================= */}

        {active === "My Uploads" && (

          <div className="mt-10 bg-slate-900 rounded-2xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">

                My Uploads

              </h2>

              <span className="bg-green-600 px-4 py-2 rounded-xl">

                {

                  files.filter(

                    file=>file.uploadedBy===facultyName

                  ).length

                }

                &nbsp;Files

              </span>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b border-slate-700">

                    <th className="text-left py-4">

                      Type

                    </th>

                    <th className="text-left py-4">

                      Subject

                    </th>

                    <th className="text-left py-4">

                      Year

                    </th>

                    <th className="text-left py-4">

                      Uploaded By

                    </th>

                    <th className="text-left py-4">

                      Action

                    </th>

                  </tr>

                </thead>

                <tbody>

                  {

                    files

                    .filter(

                      file=>file.uploadedBy===facultyName

                    )

                    .filter(

                      file=>

                        file.subject

                        ?.toLowerCase()

                        .includes(

                          search.toLowerCase()

                        )

                        ||

                        file.type

                        ?.toLowerCase()

                        .includes(

                          search.toLowerCase()

                        )

                    )

                    .map(file=>(

                      <tr

                        key={file.id}

                        className="border-b border-slate-800"

                      >

                        <td className="py-4">

                          {file.type}

                        </td>

                        <td>

                          {file.subject}

                        </td>

                        <td>

                          {file.year}

                        </td>

                        <td>

                          {file.uploadedBy}

                        </td>

                        <td>

                          <div className="flex gap-3">

                            <a

                              href={file.link}

                              target="_blank"

                              rel="noreferrer"

                              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"

                            >

                              Open

                            </a>

                            <button

                              onClick={async()=>{

                                if(

                                  window.confirm(

                                    "Delete this file?"

                                  )

                                ){

                                  await deleteDoc(

                                    doc(

                                      db,

                                      "files",

                                      file.id

                                    )

                                  );

                                  fetchFiles();

                                }

                              }}

                              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2"

                            >

                              <FaTrash />

                              Delete

                            </button>

                          </div>

                        </td>

                      </tr>

                    ))

                  }

                </tbody>

              </table>

            </div>

          </div>

        )}

      </main>

    </div>

  );

}

export default FacultyDashboard;