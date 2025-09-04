

export default function TaskList({ tasks, onComplete }) {
    if (tasks.length === 0) {
        return <p className="text-gray-400">There's No Task. Add New Tasks.</p>
    }

    return(
        <ul>
            {tasks.map((task, index) => (
                <li 
                    key={index}
                    className="flex justify-between items-center rounded=md p-3 shadow-sm border"
                >
                    <span>{task}</span>
                    <button 
                        onClick={() => onComplete(index)}
                        className="bg-sky-500 hover:bg-sky-700 text-sm px-3 py-1"
                    >
                        Complete
                    </button>
                </li>
            ))};
        </ul>
    )
}