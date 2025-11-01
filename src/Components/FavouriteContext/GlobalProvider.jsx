import React, { createContext, useState } from "react";
import MovieListCard from "../MovieListCard/MovieListCard";
import Fav from "../../Pages/Fav/Fav";
import Home from "../../Pages/Home/Home";

export const GlobalContext = createContext();

export const GlobalProvider = () => {
  const [FavMovies, setFavMovies] = useState({
    movies: []
  });

  return (
    <GlobalContext.Provider value={{ FavMovies, setFavMovies }}>
      <Home/>
    </GlobalContext.Provider>
  );
};
