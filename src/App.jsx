import { useState, useEffect } from 'react'
import './App.css'
function App() {
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const [todos, setTodos] = useState(() => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos ? JSON.parse(storedTodos) : [];
  });


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  function addTodo() {
  if (text.trim() === "") {
    alert("Please enter a todo");
    return;
  }

  setTodos([
    ...todos,
    {
      text,
      completed: false
    }
  ]);

  setText("");
}


  return (
    <div className="container">
      <div className="todo-card">
        <h1>My Todo List</h1>

        <div className="input-box">
          <input
            value={text}
            onChange={(e) => {
              setText(e.target.value)
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTodo();
              }
            }}
            type="text"
            placeholder="What do you need to do?"
          />
          <button
            onClick={addTodo}
          >Add Todo</button>
        </div>

        <div className="todo-list">
          {todos.map((todo, index) => (
            <div
              key={index}
              className="todo-item">
              <div className="left">
                <input type="checkbox"
                  checked={todo.completed}
                  onChange={() => {
                    setTodos(
                      todos.map((todo, i) => {

                        if (i === index) {
                          return {
                            ...todo,
                            completed: !todo.completed
                          }
                        }
                        else {
                          return todo;

                        }

                      })
                    )
                  }}
                />
                {editIndex === index ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  <span>{todo.text}</span>
                )}
              </div>

              <div className="right">
                {editIndex === index ? (
                  <button

                    onClick={() => {
                      if (editText.trim() === "") {
                        alert("Todo cannot be empty");
                        return;
                      }
                      setTodos(

                        todos.map((todo, i) => {

                          if (i === index) {
                            return {
                              ...todo,
                              text: editText
                            };
                          } else {
                            return todo;
                          }
                        })
                      );

                      setEditIndex(null);
                      setEditText("");
                    }}
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditIndex(index);
                      setEditText(todo.text);
                    }}
                  >
                    Edit
                  </button>
                )}
                <button onClick={() => {
                  setTodos(
                    todos.filter((todo, i) => {
                      return i != index;
                    })
                  );
                }}
                  className="delete">Delete</button>
              </div>
            </div>
          ))}
        </div>

        <div className="footer">
          <p>Total Todos : {todos.length}</p>
          <button
            onClick={() => {
              setTodos([]);
            }}
            className="clear-btn">Clear All</button>
        </div>

      </div>
    </div>
  );
}

export default App;
