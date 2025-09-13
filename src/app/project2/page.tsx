"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [...prev, trimmed]);
    setInput("");
  };

  const removeTodo = (index: number) => {
    setTodos((prev) => prev.filter((_, i) => i != index));
  };

  useEffect(() => {
    console.log("Todos updated:", todos);
  }, [todos]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Todo List</h1>
        <div className="flex mb-4 gap-1">
          <input
            placeholder="Enter a task"
            className="flex-grow px-3 py-2 border rounded-xl outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="button"
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
          >
            Add
          </button>
        </div>
        <ul className="space-y-2">
          {todos.map((todo, i) => (
            <li className=" " key={i}>
              <span>{todo}</span>
              <button
                type="button"
                onClick={() => removeTodo(i)}
                className="text-red-500 hover:text-red-700"
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
