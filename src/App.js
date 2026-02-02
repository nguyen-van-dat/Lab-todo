import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Go to supermarket", done: false },
    { id: 2, text: "Do my homework", done: true },
    { id: 3, text: "Play game", done: false },
  ]);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // dialog state
  const [dialog, setDialog] = useState(null); // create | update | delete | null
  const [selectedTodo, setSelectedTodo] = useState(null);

  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const inputRef = useRef(null);

  // auto focus
  useEffect(() => {
    if (dialog && inputRef.current) {
      inputRef.current.focus();
    }
  }, [dialog]);

  // toggle done
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  // filter + search
  const filteredTodos = todos.filter((todo) => {
    const matchFilter =
      filter === "all"
        ? true
        : filter === "done"
        ? todo.done
        : !todo.done;

    const matchSearch = todo.text
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  // CREATE
  const openCreate = () => {
    setDialog("create");
    setInput("");
    setError("");
  };

  const createTodo = () => {
    if (!input.trim()) {
      setError("Todo name is required");
      return;
    }
    setTodos([
      ...todos,
      { id: Date.now(), text: input, done: false },
    ]);
    setDialog(null);
  };

  // UPDATE
  const openUpdate = (todo) => {
    setSelectedTodo(todo);
    setInput(todo.text);
    setError("");
    setDialog("update");
  };

  const updateTodo = () => {
    if (!input.trim()) {
      setError("Todo name is required");
      return;
    }
    if (input === selectedTodo.text) {
      setDialog(null);
      return;
    }
    setTodos(
      todos.map((t) =>
        t.id === selectedTodo.id
          ? { ...t, text: input }
          : t
      )
    );
    setDialog(null);
  };

  // DELETE
  const openDelete = (todo) => {
    setSelectedTodo(todo);
    setDialog("delete");
  };

  const deleteTodo = () => {
    setTodos(todos.filter((t) => t.id !== selectedTodo.id));
    setDialog(null);
  };

  return (
    <div className="container">
      <div className="todo-card">
        <h1>TODO</h1>

        {/* search + create */}
        <div className="top">
          <input
            placeholder="Input search key"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={openCreate}>Create</button>
        </div>

        {/* filter */}
        <div className="filters">
          {["all", "done", "doing"].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
>
              {f === "all"
                ? "All"
                : f === "done"
                ? "Done"
                : "In-progress"}
            </button>
          ))}
        </div>

        {/* list */}
        <ul>
          {filteredTodos.length === 0 && (
            <p className="no-result">No search found</p>
          )}

          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={todo.done ? "done" : ""}
            >
              <span onClick={() => toggleTodo(todo.id)}>
                {todo.text}
              </span>
              <div className="actions">
                <button
                  className="delete"
                  onClick={() => openDelete(todo)}
                >
                  🗑
                </button>
                <button
                  className="update"
                  onClick={() => openUpdate(todo)}
                >
                  ✎
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* DIALOG */}
      {dialog && (
        <div className="dialog-overlay">
          <div className="dialog">
            {(dialog === "create" ||
              dialog === "update") && (
              <>
                <h3>
                  {dialog === "create"
                    ? "Create Todo"
                    : "Update Todo"}
                </h3>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError("");
                  }}
                  className={error ? "error" : ""}
                />
                {error && (
                  <p className="error-text">{error}</p>
                )}
                <div className="dialog-actions">
                  <button onClick={() => setDialog(null)}>
                    Close
                  </button>
                  <button
                    className="primary"
                    onClick={
                      dialog === "create"
                        ? createTodo
                        : updateTodo
                    }
                  >
                    {dialog === "create"
                      ? "Create"
                      : "Save"}
                  </button>
                </div>
              </>
            )}

            {dialog === "delete" && (
              <>
                <h3>Delete Todo?</h3>
                <p>{selectedTodo.text}</p>
                <div className="dialog-actions">
                  <button onClick={() => setDialog(null)}>
                    Cancel
                  </button>
                  <button
                    className="danger"
                    onClick={deleteTodo}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
          </div>
      )}
    </div>
  );
}

export default App;
