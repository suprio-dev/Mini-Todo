import { useEffect, useRef, useState } from "react";

export const Todo = () => {
  let [input, setInput] = useState("");
  let [todos, setTodos] = useState([]);
  let [id, setId] = useState(0);
  let inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="todo-container">
      <div className="todo-header">
        <span className="todo-icon">✦</span>
        <h3>My Tasks</h3>
        <p>Organize your day, one task at a time.</p>
      </div>

      <form
        className="todo-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          setTodos((prev) => [...prev, { input: input, id: id }]);
          setId((prev) => prev + 1);
          setInput("");
        }}
      >
        <input
          type="text"
          placeholder="What needs to be done?"
          value={input}
          ref={inputRef}
          onInput={(e) => setInput(e.target.value)}
        />
        <button type="submit">+ Add Task</button>
      </form>

      <div className="todo-list-header">
        <h4>Your Tasks</h4>
        <span className="task-count">{todos.length} Tasks</span>
      </div>

      <ul className="todo-list">
        {todos.map(({ input, id }) => (
          <li className="todo-item" key={id} id={id}>
            <span className="task-dot"></span>
            <span className="task-text">{input}</span>
            <button
              className="delete-btn"
              aria-label="Delete task"
              title="Delete task"
              onClick={(e) => {
                let Id = e.target.closest("li").id;
                setTodos((prev) => {
                  return prev.filter(({ id }) => {
                    return Number(Id) !== id;
                  });
                });
              }}
              type="button"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <div className="empty-state">
          <span>📝</span>
          <p>No tasks yet</p>
          <small>Add your first task and get started!</small>
        </div>
      )}

      <div className="todo-footer">Stay focused. Keep building. 🚀</div>
    </div>
  );
};