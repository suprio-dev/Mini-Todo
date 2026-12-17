
import { useEffect, useRef, useState } from "react";

const typingPhrases = [
  "Organize your day, one task at a time.",
  "Turn your plans into progress.",
  "Small steps. Big achievements.",
  "Stay focused. Keep building.",
];

export const Todo = () => {
  let [input, setInput] = useState("");
  let [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("Todos")) || [],
  );
  let [editing, setEditing] = useState(false);
  let [id, setId] = useState(0);
  let inputRef = useRef(null);

  // Typing animation
  let [typedText, setTypedText] = useState("");
  let [phraseIndex, setPhraseIndex] = useState(0);
  let [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = typingPhrases[phraseIndex];
    let timeout;

    if (!isDeleting && typedText === currentPhrase) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
    } else {
      timeout = setTimeout(() => {
        setTypedText((prev) =>
          isDeleting
            ? prev.slice(0, -1)
            : currentPhrase.slice(0, prev.length + 1),
        );
      }, isDeleting ? 35 : 55);
    }

    return () => clearTimeout(timeout);
  }, [typedText, phraseIndex, isDeleting]);

  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const playCompleteSound = () => {
    const audio = new Audio(`${import.meta.env.BASE_URL}sounds/complete.mp3`);
    audio.volume = 0.4;
    audio.play();
  };

  const playCelebrationSound = () => {
    const audio = new Audio(
      `${import.meta.env.BASE_URL}sounds/celebration.mp3`,
    );
    audio.volume = 0.5;
    audio.play();
  };

  useEffect(() => {
    if (
      todos.length > 0 &&
      todos.every(({ isChecked }) => isChecked === true)
    ) {
      playCelebrationSound();
    }
  }, [todos]);

  return (
    <div className="todo-container">
      <div className="todo-header">
        <span className="todo-icon">✦</span>
        <h3 className="todo-brand">
          nextup<span className="brand-dev">.dev</span>
        </h3>
        <p className="typing-tagline">
          {typedText}
          <span className="typing-cursor"></span>
        </p>
      </div>

      <form
        className="todo-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (editing) {
            if (!input.trim()) return;

            let data = todos.find(({ isEdit }) => isEdit);
            if (!data) return;

            let editId = data.id;

            setTodos((prev) => [
              ...prev.filter(({ id }) => id !== editId),
              { ...data, input: input, isEdit: false },
            ]);

            setInput("");
            setEditing(false);
            return;
          }

          if (!input.trim()) return;
          setTodos((prev) => [
            ...prev,
            { input: input, id: id, isChecked: false, isEdit: false },
          ]);
          setId((prev) => prev + 1);
          setInput("");
        }}
      >
        <div className="todo-input-group">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={input}
            ref={inputRef}
            maxLength={80}
            onInput={(e) => setInput(e.target.value)}
          />

          <div className="character-info">
            <div className="character-progress">
              <div
                className="character-progress-fill"
                style={{ width: `${(input.trim().length / 80) * 100}%` }}
              ></div>
            </div>

            <span className="character-count">
              {input.trim().length} / 80 characters
            </span>
          </div>

          {editing && (
            <button
              type="button"
              className="cancel-edit-btn"
              aria-label="Cancel editing"
              title="Cancel editing"
              onClick={() => {
                setEditing(false);
                setInput("");
              }}
            >
              ✕ Cancel edit
            </button>
          )}
        </div>

        <button type="submit" className={editing ? "update-btn" : ""}>
          {editing ? "✔ Update" : "+ Add Task"}
        </button>
      </form>

      <div className="todo-stats">
        <div className="stat-card stat-completed">
          <span className="stat-icon">✔</span>
          <div className="stat-info">
            <span className="stat-number">
              {todos.filter(({ isChecked }) => isChecked === true).length}
            </span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        <div className="stat-card stat-pending">
          <span className="stat-icon">⏳</span>
          <div className="stat-info">
            <span className="stat-number">
              {todos.filter(({ isChecked }) => isChecked === false).length}
            </span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-top">
          <span className="progress-title">Progress</span>
          <span className="progress-percent">
            {todos.filter(({ isChecked }) => isChecked === true).length
              ? (
                  (todos.filter(({ isChecked }) => isChecked === true).length /
                    todos.length) *
                  100
                ).toFixed(0)
              : "0"}
            %
          </span>
        </div>
        <div
          className="progress-track"
          role="progress"
          aria-label="Task completion progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={
            todos.filter(({ isChecked }) => isChecked === true).length
              ? (todos.filter(({ isChecked }) => isChecked === true).length /
                  todos.length) *
                100
              : "0"
          }
        >
          <div
            className="progress-fill"
            style={{
              width: `${
                todos.filter(({ isChecked }) => isChecked === true).length
                  ? (todos.filter(({ isChecked }) => isChecked === true)
                      .length /
                      todos.length) *
                    100
                  : "0"
              }%`,
            }}
          ></div>
        </div>
      </div>

      {todos.length > 0 &&
        todos.filter(({ isChecked }) => isChecked === true).length ===
          todos.length && (
          <div className="celebration" role="status" aria-live="polite">
            <div className="confetti-wrap" aria-hidden="true">
              {[...Array(14)].map((_, i) => (
                <span key={i} className="confetti" />
              ))}
            </div>
            <span className="celebration-emoji">🎉</span>
            <div className="celebration-text">
              <strong>All tasks done!</strong>
              <small>You crushed it today. Take a break 😎</small>
            </div>
          </div>
        )}

      <div className="todo-list-header">
        <h4>Your Tasks</h4>
        <div className="list-header-actions">
          <span className="task-count">
            {todos.length === 1
              ? `${todos.length} Task`
              : `${todos.length} Tasks`}
          </span>
          {todos.length > 0 && (
            <button
              type="button"
              className="clear-all-btn"
              aria-label="Clear all tasks"
              title="Clear all tasks"
              onClick={() => {
                setTodos([]);
                localStorage.setItem("Todos", JSON.stringify(todos));
              }}
            >
              🗑 Clear All
            </button>
          )}
        </div>
      </div>

      <ul className="todo-list">
        {todos.map(({ input, id, isChecked }) => (
          <li className="todo-item" key={id} id={id}>
            <input
              type="checkbox"
              className="task-check"
              id={id}
              checked={isChecked}
              aria-label="Mark task as done"
              onChange={(e) => {
                if (e.target.checked) {
                  playCompleteSound();
                }
                setTodos((prev) => {
                  return prev.map(({ input, id, isChecked }) => {
                    if (Number(e.target.id) !== id)
                      return { input: input, isChecked: isChecked, id: id };
                    return { input: input, isChecked: !isChecked, id: id };
                  });
                });
              }}
            />
            <span className="task-text">{input}</span>
            <button
              type="button"
              className="edit-btn"
              aria-label="Edit task"
              title="Edit task"
              onClick={(e) => {
                let Id = e.target.closest("li").id;
                let data = todos.find(({ id }) => Number(Id) === id);

                setTodos((prev) =>
                  prev.map((todo) => ({
                    ...todo,
                    isEdit: todo.id === Number(Id),
                  })),
                );
                setEditing(true);
                setInput(data.input);
                inputRef.current.focus();
              }}
            >
              ✎
            </button>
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
