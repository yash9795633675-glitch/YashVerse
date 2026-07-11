import { useState } from "react";
import { FaBook, FaPlus, FaTrash } from "react-icons/fa";

function StudyPlanner() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <section className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <FaBook className="text-4xl text-blue-500" />

          <h1 className="text-4xl font-bold">
            Study Planner
          </h1>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Add today's study task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-5 py-4 outline-none"
            />

            <button
              onClick={addTask}
              className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl"
            >
              <FaPlus />
            </button>

          </div>

          <div className="mt-8 space-y-4">

            {tasks.length === 0 ? (
              <p className="text-slate-400">
                No tasks added yet.
              </p>
            ) : (
              tasks.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-800 p-4 rounded-xl flex justify-between items-center"
                >
                  <span>{item}</span>

                  <button
                    onClick={() => deleteTask(index)}
                    className="text-red-500 hover:text-red-400"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

export default StudyPlanner;