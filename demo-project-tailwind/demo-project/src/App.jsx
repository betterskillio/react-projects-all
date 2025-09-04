import { useState } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (newTask) => {
    setTasks([...tasks, newTask])
  };

  const completeTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1);
    setTasks(updatedTasks);
  };

  return (
    <div className="min-h-screen bg-stone-800 flex-col items-center justify-center p-4">
      <div className="w-full max-w-md p-6 rounded-lg bg-stone-700">
        <h1 className="font-mono text-2xl font-bold mb-6 text-center text-stone-800">Task Tracker</h1>
        <TaskForm onAdd={addTask}/>
      </div>
      <div className="mt-10 w-full max-w-md p-6 rounded-lg bg-stone-700">
        <TaskList tasks={tasks} onComplete={completeTask}/>
      </div>
    </div>
  )
}