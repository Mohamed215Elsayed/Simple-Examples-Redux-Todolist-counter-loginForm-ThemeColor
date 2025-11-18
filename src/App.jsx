import { useSelector } from "react-redux";
import Counter from "./components/Counter";
import Login from "./components/Login";
import TodoList from "./components/TodoList";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./App.css";
function App() {
  const theme = useSelector((state) => state.theme.mode);

  return (
    <div className={theme === "dark" ? "dark-theme" : "light-theme"}>
      <ThemeSwitcher />
      <Counter />
      <Login />
      <TodoList />
    </div>
  );
}

export default App;
