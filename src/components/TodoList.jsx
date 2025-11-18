import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "../redux/actions/todoActions";


function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h2 className="title">📝 قائمة المهام</h2>
      <button className="add-button" onClick={() => dispatch(addTodo("مهمة جديدة"))}>
        ➕ أضف مهمة
      </button>

      <div className="todo-list">
        {todos.map((todo) => (
          <div key={todo.id} className="todo-item">
            <span
              className={`todo-text ${todo.completed ? "completed" : ""}`}
              onClick={() => dispatch(toggleTodo(todo.id))}
            >
              {todo.text}
            </span>

            <button
              className="delete-button"
              onClick={() => dispatch(deleteTodo(todo.id))}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;