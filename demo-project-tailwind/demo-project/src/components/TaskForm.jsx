import { useState } from "react";

export default function TaskForm({onAdd}) {
    const [task, setTask] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if(!task.trim()) return

        onAdd(task);

        setTask("");
    }

    return(
        <form 
            onSubmit={handleSubmit}
            className="flex items-center gap-4 mb-4"
        >
            <input 
                type="text" 
                value={task} 
                onChange={(e) => setTask(e.target.value)} 
                placeholder="Enter new task."
                className="flex-grow border rounded px-3 py-1"
            />
            <button type="submit" className="bg-blue-800 px-4 py-1 text-black rounded-md  hover:bg-blue-600">Add Task</button>
        </form>
    );
}