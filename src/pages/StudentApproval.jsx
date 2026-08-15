import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";
import { showToast } from "../utils/toast";

function StudentApproval() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Students
  const fetchStudents = async () => {
    try {
      const snapshot = await getDocs(collection(db, "users"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setStudents(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Change Student ↔ Faculty
  const changeRole = async (id, currentRole) => {
    try {
      await updateDoc(doc(db, "users", id), {
        role: currentRole === "faculty" ? "student" : "faculty",
        status: "approved",
      });

      showToast("Role updated successfully ✅", "success");
      
      fetchStudents();
    } catch (error) {
      console.log(error);
      showToast("Something went wrong ❌", "error");
    }
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Student Approval
      </h1>

      {loading ? (
        <p className="text-slate-400">
          Loading Students...
        </p>
      ) : (
        <div className="overflow-x-auto bg-slate-900 rounded-2xl border border-slate-800">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Role</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr
                  key={student.id}
                  className="border-t border-slate-800"
                >
                  <td className="p-4">
                    {student.name}
                  </td>

                  <td className="p-4">
                    {student.email}
                  </td>

                  <td className="p-4">
                    {student.role}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        student.status === "approved"
                          ? "bg-green-600"
                          : "bg-yellow-600"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        changeRole(student.id, student.role)
                      }
                      className={`px-4 py-2 rounded-lg font-semibold ${
                        student.role === "faculty"
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                    >
                      {student.role === "faculty"
                        ? "Remove Faculty"
                        : "Make Faculty"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentApproval;