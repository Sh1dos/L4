import React, { createContext, useContext, useState } from 'react';

const Context = createContext();

export const Provider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <Context.Provider value={{ isDark, toggleTheme }}>
      {children}
    </Context.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(Context);
  if (!context) {
    throw new Error('useTheme must be used within a Provider');
  }
  return context;
};