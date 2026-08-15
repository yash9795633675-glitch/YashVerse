import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase";
import { showToast } from "../utils/toast";

function UploadManager({ role }) {

  const isAdmin = role === "admin";

  const pageTitle = isAdmin
    ? "Admin Upload Management"
    : "Faculty Upload Management";

  const buttonText = isAdmin
    ? "Upload File"
    : "Upload Material";

  const [files, setFiles] = useState([]);

  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("All");

  const [yearFilter, setYearFilter] = useState("All");

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    type: "Notes",
    year: "1st Year",
    subject: "",
    unit: "Unit 1",
    link: "",
  });

  const fetchFiles = async () => {
    try {

      const snapshot = await getDocs(
        collection(db, "files")
      );

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setFiles(data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const uploadFile = async () => {

    if (
      !form.subject ||
      !form.unit ||
      !form.link
    ) {
      showToast("Please fill all fields", "warn");
      return;
    }

    try {

      if (editingId) {

        await updateDoc(
          doc(db, "files", editingId),
          form
        );

        showToast("File updated successfully", "success");

        setEditingId(null);

      } else {

        await addDoc(
          collection(db, "files"),
          {
            ...form,
            uploadedBy:
              localStorage.getItem("name"),
            uploadedByRole: role,
            createdAt: new Date(),
          }
        );

        showToast("File uploaded successfully", "success");

      }

      setForm({
        type: "Notes",
        year: "1st Year",
        subject: "",
        unit: "Unit 1",
        link: "",
      });

      fetchFiles();

    } catch (error) {

      console.log(error);

      showToast("Something went wrong", "error");

    }

  };

  const deleteFile = async (id) => {

    if (!window.confirm("Delete this file?"))
      return;

    try {

      await deleteDoc(doc(db, "files", id));

      fetchFiles();

    } catch (error) {

      console.log(error);

    }

  };

  const editFile = (file) => {

    setEditingId(file.id);

    setForm({
      type: file.type,
      year: file.year,
      subject: file.subject,
      unit: file.unit,
      link: file.link,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };
    return (
    <div className="mt-10">

      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-3xl font-bold text-white">
              {pageTitle}
            </h2>

            <p className="text-slate-400 mt-2">
              Upload Notes, PYQs & Syllabus
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>

            <label className="text-slate-300 block mb-2">
              Material Type
            </label>

            <select
              value={form.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  type: e.target.value,
                })
              }
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            >
              <option>Notes</option>
              <option>PYQ</option>
              <option>Syllabus</option>
            </select>

          </div>

          <div>

            <label className="text-slate-300 block mb-2">
              Year
            </label>

            <select
              value={form.year}
              onChange={(e) =>
                setForm({
                  ...form,
                  year: e.target.value,
                })
              }
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            >
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>

          </div>

          <div>

            <label className="text-slate-300 block mb-2">
              Subject
            </label>

            <input
              type="text"
              placeholder="Engineering Mathematics"
              value={form.subject}
              onChange={(e) =>
                setForm({
                  ...form,
                  subject: e.target.value,
                })
              }
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            />

          </div>

          <div>

            <label className="text-slate-300 block mb-2">
              Unit
            </label>

            <select
              value={form.unit}
              onChange={(e) =>
                setForm({
                  ...form,
                  unit: e.target.value,
                })
              }
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            >
              <option>Unit 1</option>
              <option>Unit 2</option>
              <option>Unit 3</option>
              <option>Unit 4</option>
              <option>Unit 5</option>
            </select>

          </div>

          <div className="md:col-span-2">

            <label className="text-slate-300 block mb-2">
              Google Drive Link
            </label>

            <input
              type="text"
              placeholder="https://drive.google.com/..."
              value={form.link}
              onChange={(e) =>
                setForm({
                  ...form,
                  link: e.target.value,
                })
              }
              className="w-full bg-slate-800 rounded-xl p-4 outline-none border border-slate-700"
            />

          </div>

        </div>

        <button
          onClick={uploadFile}
          className={`mt-8 px-8 py-4 rounded-xl font-semibold transition ${
            editingId
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {editingId ? "Update File" : buttonText}
        </button>

      </div>
            {/* Search & Filters */}

      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 mt-8">

        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Search Subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-800 p-4 rounded-xl outline-none"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-800 p-4 rounded-xl outline-none"
          >
            <option>All</option>
            <option>Notes</option>
            <option>PYQ</option>
            <option>Syllabus</option>
          </select>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="bg-slate-800 p-4 rounded-xl outline-none"
          >
            <option>All</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>

        </div>

      </div>

      {/* Uploaded Files */}

      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 mt-8">

        <h2 className="text-2xl font-bold mb-6">
          Uploaded Files
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-700">

                <th className="text-left py-3">Type</th>

                <th className="text-left py-3">Subject</th>

                <th className="text-left py-3">Year</th>

                <th className="text-left py-3">Unit</th>

                <th className="text-left py-3">
                  Uploaded By
                </th>

                <th className="text-left py-3">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {files
                .filter((file) => {

                  const matchSearch =
                    file.subject
                      ?.toLowerCase()
                      .includes(
                        search.toLowerCase()
                      );

                  const matchType =
                    typeFilter === "All" ||
                    file.type === typeFilter;

                  const matchYear =
                    yearFilter === "All" ||
                    file.year === yearFilter;

                  return (
                    matchSearch &&
                    matchType &&
                    matchYear
                  );

                })
                .map((file) => (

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

                      {file.unit}

                    </td>

                    <td>

                      <div>

                        <p>

                          {file.uploadedBy}

                        </p>

                        <span className="text-xs text-slate-400">

                          {file.uploadedByRole}

                        </span>

                      </div>

                    </td>

                    <td>

                      {isAdmin ||
                      file.uploadedBy ===
                        localStorage.getItem("name") ? (

                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              editFile(file)
                            }
                            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              deleteFile(file.id)
                            }
                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>

                        </div>

                      ) : (

                        <span className="text-slate-500">

                          No Permission

                        </span>

                      )}

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>
          </div>
  );
}

export default UploadManager;