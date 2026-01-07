import styled from "./app.module.css";
import Header from "./Components/Header";
import Body from "./Components/Body";
import { useState, useEffect } from "react";
import {
  fetchTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "services/todoService";

function App() {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [select, setSelect] = useState("ALL");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos()
      .then(setTodos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleAddTodo(e) {
    e.preventDefault();
    if (!input.trim()) return;

    const savedTodo = await createTodo({
      title: input,
      completed: false,
    });

    setTodos((prev) => [...prev, savedTodo]);
    setInput("");
    setShowForm(false);
  }

  async function handleToggle(id) {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    const updated = await updateTodo(id, {
      completed: !todo.completed,
    });

    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(id) {
    await deleteTodo(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  const filteredTodos = todos.filter((todo) => {
    if (select === "DONE" && !todo.completed) return false;
    if (select === "ONGOING" && todo.completed) return false;
    if (search.trim() === "") return true;
    return todo.title.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <div
      className={styled.app}
      style={{ backgroundColor: isDark ? "var(--black)" : "" }}
    >
      <div className={styled.container}>
        <Header
          onSetIsDark={setIsDark}
          isDark={isDark}
          setSearch={setSearch}
          search={search}
          todos={todos}
          select={select}
          setSelect={setSelect}
        />

        <Body
          isDark={isDark}
          todos={filteredTodos}
          setInput={setInput}
          input={input}
          onClick={handleAddTodo}
          setShowForm={setShowForm}
          showForm={showForm}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
