import NewTodo from "./components/NewTodo";
import Todos from "./components/todo";
import Todo from "./models/todo";
import { useState } from "react";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = (todoText: string) => {
    const newTodo = new Todo(todoText)

    setTodos((prev) => {
      return prev.concat(newTodo);
    });
    
  };

  return (
    <div>
      <NewTodo onAddTodo={handleAddTodo}/>
      <Todos item={todos}/>
    </div>
  );
}

export default App;
