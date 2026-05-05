import { useContext } from "react";

import { ThemeContext } from './context/ToggleContext';
import './App.css';

function App() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`app ${dark ? 'dark' : 'light'}`}>
      <div className="container">
        <h1 className="title">Theme Toggle</h1>
        <p className="description">
          Click the button below to switch between light and dark mode
        </p>
        <button onClick={toggleTheme} className="toggle-btn">
          {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        <p className="status">
          Current theme: <strong>{dark ? 'Dark' : 'Light'}</strong>
        </p>
      </div>
    </div>
  );
}
export default App