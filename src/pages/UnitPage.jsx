import { useEffect, useState } from "react";
import { FaDownload, FaBookmark } from "react-icons/fa";
import { useParams, useLocation } from "react-router-dom";

import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { showToast } from "../utils/toast";
import {
  normalizeText,
  normalizeUnitValue,
  normalizeYearValue,
} from "../utils/subjectUtils";

function UnitPage() {
  const { year, subject } = useParams();
  const location = useLocation();
  const email = localStorage.getItem("email");

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const decodedYear = decodeURIComponent(year || "").trim();
  const querySubject = decodeURIComponent(subject || "").trim();
  const displaySubject = querySubject || subject;
  const normalizedYear = normalizeYearValue(decodedYear);
  const normalizedSubject = normalizeText(querySubject);
  const units = ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"];

  const currentType = location.pathname.includes("/pyq")
    ? "PYQ"
    : location.pathname.includes("/syllabus")
    ? "Syllabus"
    : "Notes";

  const showUnits = true;

  useEffect(() => {
    const fetchFiles = async () => {
      const snapshot = await getDocs(collection(db, "files"));

      const arr = [];

      snapshot.forEach((doc) => {
        const data = doc.data();

        if (
          data.type === currentType &&
          normalizeYearValue(data.year) === normalizedYear &&
          normalizeText(data.subject) === normalizedSubject
        ) {
          arr.push({
            id: doc.id,
            unit: data.unit || "Unit 1",
            ...data,
          });
        }
      });

      setUploadedFiles(arr);
    };

    fetchFiles();
  }, [normalizedYear, normalizedSubject, currentType]);

  const displayedFiles = uploadedFiles;

  const saveFile = (file) => {
    if (!email) {
      showToast("Please login first", "warn");
      return;
    }

    const storageKey =
      currentType === "Notes"
        ? `notes_${email}`
        : `pyqs_${email}`;

    const oldFiles =
      JSON.parse(localStorage.getItem(storageKey)) || [];

    const alreadySaved = oldFiles.some(
      (item) => item.id === file.id
    );

    if (alreadySaved) {
      showToast("Already saved", "info");
      return;
    }

    oldFiles.push({
      id: file.id,
      title: displaySubject,
      unit: file.unit,
      link: file.link,
    });

    localStorage.setItem(
      storageKey,
      JSON.stringify(oldFiles)
    );

    showToast("Saved successfully", "success");
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center">
          {displaySubject}
        </h1>

        <p className="text-center text-slate-400 mt-2 mb-10">
          {year} • {currentType}
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {(showUnits ? units : ["Files"]).map((unit, index) => {
            const files = showUnits
              ? displayedFiles.filter(
                  (item) => normalizeUnitValue(item.unit) === normalizeUnitValue(unit)
                )
              : displayedFiles;

            return (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
              >
                <h2 className="text-2xl font-bold mb-6">
                  {showUnits ? unit : currentType}
                </h2>

                {files.length > 0 ? (
                  files.map((file) => (
                    <div
                      key={file.id}
                      className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <FaDownload className="text-xl text-blue-400" />
                          <a
                            href={file.link || file.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-lg font-semibold hover:underline"
                          >
                            {file.title || displaySubject}
                          </a>
                        </div>

                        <p className="text-sm text-slate-400 mt-1">
                          {file.uploadedBy ? `Uploaded by ${file.uploadedBy}` : "Uploaded"}
                        </p>
                      </div>

                      <div className="flex-shrink-0 flex items-center gap-3">
                        <a
                          href={file.link}
                          target="_blank"
                          rel="noreferrer"
                          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl flex items-center gap-2 text-sm"
                        >
                          <FaDownload />
                          Open
                        </a>

                        {(currentType === "Notes" || currentType === "PYQ") && (
                          <button
                            onClick={() => saveFile(file)}
                            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl flex items-center gap-2 text-sm"
                          >
                            <FaBookmark />
                            Save
                          </button>
                        )}
                      </div>
                    </div>
                  ))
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