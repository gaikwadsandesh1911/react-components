import { useState } from "react";

const Tabs = ["all", "active", "completed"];

const intialTask = [
  {
    id: crypto.randomUUID(),
    text: "Learn React.js",
    completed: false,
  },
  {
    id: crypto.randomUUID(),
    text: "Learn Next.js",
    completed: false,
  },
];

export default function Todo() {

  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(intialTask);
  const [filter, setFilter] = useState('all');

  const filterdTasks = tasks.filter((task) => {
    if(filter == 'active') return !task.completed;
    if(filter == 'completed') return task.completed;
    return true
  });

  function addTask(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const newTask = {
      id: crypto.randomUUID(),
      text: input.trim(),
      completed: false,
    };
    setTasks((prev) => [...prev, newTask]);
    setInput("")
  };

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id != id));
  };

  return (
    <div className="p-4 bg-green-100">
      <h1 className="text-center text-2xl">Todo App</h1>
      <div className="my-5">
        <form onSubmit={addTask} className="flex gap-2 items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-1 rounded-lg border border-blue-400 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter task..."
          />
          <button className="bg-blue-500 text-white px-4 py-1 rounded-lg">
            Add Task
          </button>
        </form>
      </div>
      <div className="flex gap-2 mb-5">
        {
            Tabs.map((tab)=>(
                <button key={tab} className={`capitalize px-4 py-1 rounded-xl ${filter === tab ? 'bg-blue-500 text-white' : 'bg-gray-400'}`} onClick={()=>setFilter(tab)} > {tab} </button>
            ))
        }
      </div>
      <div>
        {filterdTasks.length === 0 ? (
          <div>
            <p className="p-4 text-center text-gray-500 ">No Tasks Found</p>
          </div>
        ) : (
          <div>
            {filterdTasks.map((task) => (
              <div key={task.id}>
                <div className="flex items-center gap-3 border rounded-lg my-1 p-2">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span
                    className={`flex-1 ${task.completed ? "line-through" : ""}`}
                  >
                    {task.text}
                  </span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-500 px-4 py-1 border rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
