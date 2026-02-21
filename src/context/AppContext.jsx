import { createContext, useReducer, useState, useMemo } from "react";
import { appReducer } from "../reducer/appReducer";

export const AppContext = createContext();

const initialState = {
  favorites: []
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  // useMemo optimization
  const totalFavorites = useMemo(() => {
    return state.favorites.length;
  }, [state.favorites]);

  return (
    <AppContext.Provider
      value={{
        favorites: state.favorites,
        dispatch,
        theme,
        toggleTheme,
        totalFavorites
      }}
    >
      {children}
    </AppContext.Provider>
  );
};