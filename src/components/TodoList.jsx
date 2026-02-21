import { useState, useEffect } from 'react';
import './TodoList.css';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [a11yMode, setA11yMode] = useState(() => {
    return localStorage.getItem('a11yMode') === 'true';
  });
  const [activeSubtaskInput, setActiveSubtaskInput] = useState(null);
  const [subtaskInputValue, setSubtaskInputValue] = useState('');

  useEffect(() => {
    document.body.classList.toggle('a11y-mode', a11yMode);
  }, []);

  const toggleA11yMode = () => {
    const next = !a11yMode;
    setA11yMode(next);
    document.body.classList.toggle('a11y-mode', next);
    localStorage.setItem('a11yMode', next);
  };

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, {
      id: Date.now(),
      text: inputValue,
      completed: false,
      subtasks: [],
    }]);
    setInputValue('');
  };

  const addSubtask = (todoId) => {
    if (subtaskInputValue.trim() === '') return;
    setTodos(todos.map((todo) =>
      todo.id === todoId
        ? {
          ...todo,
          subtasks: [
            ...todo.subtasks,
            { id: Date.now(), text: subtaskInputValue, completed: false },
          ],
        }
        : todo
    ));
    setSubtaskInputValue('');
  };

  const toggleSubtask = (todoId, subtaskId) => {
    setTodos(todos.map((todo) => {
      if (todo.id !== todoId) return todo;

      const updatedSubtasks = todo.subtasks.map((subtask) =>
        subtask.id === subtaskId
          ? { ...subtask, completed: !subtask.completed }
          : subtask
      );

      const allDone = updatedSubtasks.length > 0 && updatedSubtasks.every((s) => s.completed);

      return { ...todo, subtasks: updatedSubtasks, completed: allDone };
    }));
  };

  const deleteSubtask = (todoId, subtaskId) => {
    setTodos(todos.map((todo) => {
      if (todo.id !== todoId) return todo;

      const updatedSubtasks = todo.subtasks.filter((s) => s.id !== subtaskId);

      // If deleting a subtask leaves all remaining ones complete, keep parent
      // state accurate — if none remain, un-complete the parent.
      const allDone = updatedSubtasks.length > 0 && updatedSubtasks.every((s) => s.completed);

      return { ...todo, subtasks: updatedSubtasks, completed: allDone };
    }));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTodo();
  };

  const handleSubtaskKeyPress = (e, todoId) => {
    if (e.key === 'Enter') addSubtask(todoId);
  };

  const openSubtaskInput = (todoId) => {
    setActiveSubtaskInput(activeSubtaskInput === todoId ? null : todoId);
    setSubtaskInputValue('');
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>Todo List</h1>
        <button
          className={`a11y-toggle-btn ${a11yMode ? 'active' : ''}`}
          onClick={toggleA11yMode}
          title={a11yMode ? 'Switch to pink theme' : 'Switch to monochrome theme'}
        >
          ♿
        </button>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <div className="todo-item-main">
              <label className="radio-label">
                <input
                  type="radio"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className="todo-text">{todo.text}</span>
              </label>
              <div className="todo-actions">
                <button
                  className="add-subtask-btn"
                  onClick={() => openSubtaskInput(todo.id)}
                  title="Add subtask"
                >
                  + subtask
                </button>
                <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                  🗑️
                </button>
              </div>
            </div>

            {todo.subtasks.length > 0 && (
              <ul className="subtask-list">
                {todo.subtasks.map((subtask) => (
                  <li
                    key={subtask.id}
                    className={`subtask-item ${subtask.completed ? 'completed' : ''}`}
                  >
                    <label className="subtask-label">
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        onChange={() => toggleSubtask(todo.id, subtask.id)}
                      />
                      <span className="subtask-text">{subtask.text}</span>
                    </label>
                    <button
                      className="delete-btn"
                      onClick={() => deleteSubtask(todo.id, subtask.id)}
                      title="Delete subtask"
                    >
                      🗑️
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {activeSubtaskInput === todo.id && (
              <div className="subtask-input-section">
                <input
                  type="text"
                  value={subtaskInputValue}
                  onChange={(e) => setSubtaskInputValue(e.target.value)}
                  onKeyPress={(e) => handleSubtaskKeyPress(e, todo.id)}
                  placeholder="Add a subtask..."
                  autoFocus
                />
                <button
                  className="subtask-add-btn"
                  onClick={() => addSubtask(todo.id)}
                >
                  Add
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="empty-message">No todos yet. Add one above!</p>
      )}
    </div>
  );
}

export default TodoList;