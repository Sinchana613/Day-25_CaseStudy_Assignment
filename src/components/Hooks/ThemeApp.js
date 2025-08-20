import React, { useState, createContext, useContext } from 'react';

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === 'light' ? '#fff' : '#333',
          color: theme === 'light' ? '#333' : '#fff',
          minHeight: '100vh',
          padding: '20px'
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

const App = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      <h1>Theme Toggle Example</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      <p>This is {theme} mode text!</p>
    </>
  );
};

const ThemeApp = () => (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

export default ThemeApp;
