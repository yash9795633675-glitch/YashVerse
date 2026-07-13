import { useEffect, useState } from "react";
import { FaDownload, FaBookmark } from "react-icons/fa";
import { useParams, useLocation } from "react-router-dom";

import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

function UnitPage() {
  const { year, subject } = useParams();

  const location = useLocation();

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const email = localStorage.getItem("email");

  const units = [
    "Unit 1",
    "Unit 2",
    "Unit 3",
    "Unit 4",
    "Unit 5",
  ];

  const currentType = location.pathname.includes("/pyq")
    ? "PYQ"
    : location.pathname.includes("/syllabus")
    ? "Syllabus"
    : "Notes";

  useEffect(() => {
    fetchFiles();
  }, [year, subject]);

  const fetchFiles = async () => {
    try {
      const snapshot = await getDocs(
        collection(db, "files")
      );

      const data = snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        .filter(
          (item) =>
            item.type === currentType &&
            item.year === year &&
            item.subject === subject
        );

      setUploadedFiles(data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveFile = (file) => {
    if (!email) {
      alert("Please login first");
      return;
    }

    const storageKey =
      currentType === "Notes"
        ? `notes_${email}`
        : `pyqs_${email}`;

    const existingFiles = JSON.parse(
      localStorage.getItem(storageKey)
    ) || [];

    const alreadySaved = existingFiles.some(
      (item) => item.id === file.id
    );

    if (alreadySaved) {
      alert("Already saved ✅");
      return;
    }

    const updatedFiles = [
      ...existingFiles,
      {
        id: file.id,
        title: subject,
        unit: file.unit,
        link: file.link,
      },
    ];

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedFiles)
    );

    alert("Saved successfully 🚀");
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-3">
          {subject}
        </h1>

        <p className="text-slate-400 text-center mb-10">
          {year} • {currentType}
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {units.map((unit, index) => {
            const uploadedFile = uploadedFiles.find(
              (item) => item.unit === unit
            );

            return (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
              >
                <h2 className="text-2xl font-bold mb-5">
                  {unit}
                </h2>

                {uploadedFile ? (
                  <div className="flex gap-3 flex-wrap">

                    <a
                      href={uploadedFile.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl"
                    >
                      <FaDownload />
                      Open PDF
                    </a>

                    {(currentType === "Notes" ||
                      currentType === "PYQ") && (
                      <button
                        onClick={() =>
                          saveFile(uploadedFile)
                        }
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl"
                      >
                        <FaBookmark />
                        Save
                      </button>
                    )}

                  </div>
                ) : (
                  <button
                    disabled
                    className="bg-slate-700 px-5 py-3 rounded-xl cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                )}

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default UnitPage;