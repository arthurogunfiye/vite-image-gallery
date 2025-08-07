import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const getInitialTheme = () => {
  const preferredTheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches;

  const storedTheme = localStorage.getItem('darkTheme') === 'true';

  return storedTheme || preferredTheme;
};

export const AppProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(getInitialTheme());
  const [searchTerm, setSearchTerm] = useState('dog');

  const toggleDarkTheme = () => {
    const newTheme = !isDarkTheme;
    setIsDarkTheme(newTheme);
  };

  useEffect(() => {
    document.body.classList.toggle('dark-theme', isDarkTheme);
  }, [isDarkTheme]);

  return (
    <AppContext.Provider
      value={{ isDarkTheme, toggleDarkTheme, searchTerm, setSearchTerm }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => useContext(AppContext);
