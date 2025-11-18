import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../redux/actions/themeActions";

function ThemeSwitcher() {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  const toggleTheme = () => {
    dispatch(setTheme(mode === "light" ? "dark" : "light"));
  };

  return (
    <button onClick={toggleTheme}>
      Switch to {mode === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}

export default ThemeSwitcher;
