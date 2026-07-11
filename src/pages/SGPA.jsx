import { useState } from "react";

function SGPA() {
  const [subjects, setSubjects] = useState([
    { credit: "", grade: "" },
  ]);

  const [sgpa, setSgpa] = useState(null);

  const gradePoints = {
    O: 10,
    APlus: 9,
    A: 8,
    BPlus: 7,
    B: 6,
    C: 5,
    P: 4,
    F: 0,
  };

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { credit: "", grade: "" },
    ]);
  };

  const handleChange = (index, field, value) => {
    const updatedSubjects = [...subjects];

    updatedSubjects[index][field] = value;

    setSubjects(updatedSubjects);
  };

  const calculateSGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    subjects.forEach((subject) => {
      const credit = Number(subject.credit);

      const point = gradePoints[subject.grade] || 0;

      totalCredits += credit;

      totalPoints += credit * point;
    });

    const result = totalPoints / totalCredits;

    setSgpa(result.toFixed(2));
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-3xl mx-auto bg-slate-900 p-8 rounded-3xl">

        <h1 className="text-4xl font-bold mb-8 text-center">
          SGPA Calculator 🧮
        </h1>

        {subjects.map((subject, index) => (
          <div
            key={index}
            className="grid grid-cols-2 gap-4 mb-4"
          >
            <input
              type="number"
              placeholder="Credits"
              value={subject.credit}
              onChange={(e) =>
                handleChange(
                  index,
                  "credit",
                  e.target.value
                )
              }
              className="bg-slate-800 p-4 rounded-xl outline-none"
            />

            <select
              value={subject.grade}
              onChange={(e) =>
                handleChange(
                  index,
                  "grade",
                  e.target.value
                )
              }
              className="bg-slate-800 p-4 rounded-xl outline-none"
            >
              <option value="">Select Grade</option>
              <option value="O">O</option>
              <option value="APlus">A+</option>
              <option value="A">A</option>
              <option value="BPlus">B+</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="P">P</option>
              <option value="F">F</option>
            </select>
          </div>
        ))}

        <div className="flex gap-4 mt-6">
          <button
            onClick={addSubject}
            className="bg-blue-600 px-6 py-3 rounded-xl"
          >
            Add Subject
          </button>

          <button
            onClick={calculateSGPA}
            className="bg-green-600 px-6 py-3 rounded-xl"
          >
            Calculate
          </button>
        </div>

        {sgpa && (
          <div className="mt-8 text-center">
            <h2 className="text-3xl font-bold">
              Your SGPA: {sgpa}
            </h2>
          </div>
        )}
      </div>
    </section>
  );
}

export default SGPA;