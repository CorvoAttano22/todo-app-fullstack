import styled from './app.module.css';
import Header from './Components/Header';
import Body from './Components/Body';
import { useState } from 'react';

// const todoLists = [
//   { id: 1, title: 'Buy groceries', status: false },
//   { id: 2, title: 'Read a book', status: false },
//   { id: 3, title: 'Workout', status: false },
//   { id: 4, title: 'Clean the house', status: false },
// ];

function App() {
  const [isDark, setIsDark] = useState(false);
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [select, setSelect] = useState('ALL');

  function handleAddTodo(e) {
    e.preventDefault();
    if (input.trim() === '') return;
    const newTodo = {
      id: Date.now(),
      title: input,
      status: false,
    };

    setTodos([...todos, newTodo]);
    setInput('');
    setShowForm(false);
  }

  const filteredTodos = todos.filter((todo) => {
    // Filter by select value
    if (select === 'DONE' && !todo.status) return false;
    if (select === 'ONGOING' && todo.status) return false;

    // Filter by search
    if (search.trim() === '') return true;
    return todo.title.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <div
      className={styled.app}
      style={{ backgroundColor: isDark ? 'var(--black)' : '' }}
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
          setTodos={setTodos}
          todos={filteredTodos}
          setInput={setInput}
          input={input}
          onClick={handleAddTodo}
          setShowForm={setShowForm}
          showForm={showForm}
        />
      </div>
    </div>
  );
}

export default App;
