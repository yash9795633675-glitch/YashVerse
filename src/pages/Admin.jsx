import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

function Admin() {
  const [type, setType] = useState("Notes");
  const [year, setYear] = useState("1st Year");
  const [subject, setSubject] = useState("");
  const [unit, setUnit] = useState("Unit 1");
  const [link, setLink] = useState("");

  const subjects = [
    "Engineering Mathematics 1",
    "Engineering Mathematics 2",
    "Engineering Physics",
    "Engineering Chemistry",
    "Fundamental of Mechanical Engineering",
    "Fundamental of Electronics Engineering",
    "Fundamental of Electrical Engineering",
    "Soft Skills",
    "Programming for Problem Solving",
    "Environment and Ecology",
    "DBMS",
    "Operating System",
    "Data Structures",
    "Python",
    "JavaScript",
    "Computer Networks",
    "Software Engineering",
    "Data Science",
    "Artificial Intelligence",
    "Machine Learning",
    "Projects & Placements",
  ];

  const handleUpload = async () => {
    if (!subject || !link) {
      alert("Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "files"), {
        type,
        year,
        subject,
        unit,
        link,
        createdAt: new Date(),
      });

      alert("File added successfully 🚀");

      setSubject("");
      setUnit("Unit 1");
      setLink("");
    } catch (error) {
      console.log(error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-2xl mx-auto bg-slate-900 p-8 rounded-3xl border border-slate-800">
        <h1 className="text-4xl font-bold text-center mb-8">
          Admin Upload Panel 🚀
        </h1>

        <div className="space-y-5">

          <div>
            <label className="block mb-2">Type</label>

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-800 p-4 rounded-xl"
            >
              <option>Notes</option>
              <option>PYQ</option>
              <option>Syllabus</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Year</label>

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-slate-800 p-4 rounded-xl"
            >
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Subject</label>

            <input
              type="text"
              list="subjects"
              placeholder="Select or type subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-slate-800 p-4 rounded-xl"
            />

            <datalist id="subjects">
              {subjects.map((item, index) => (
                <option key={index} value={item} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block mb-2">Unit</label>

            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full bg-slate-800 p-4 rounded-xl"
            >
              <option>Unit 1</option>
              <option>Unit 2</option>
              <option>Unit 3</option>
              <option>Unit 4</option>
              <option>Unit 5</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">
              Google Drive PDF Link
            </label>

            <input
              type="text"
              placeholder="Paste Google Drive link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="w-full bg-slate-800 p-4 rounded-xl"
            />
          </div>

          <button
            onClick={handleUpload}
            className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold"
          >
            Save File
          </button>

        </div>
      </div>
    </section>
  );
}

export default Admin;