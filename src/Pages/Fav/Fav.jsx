import React from 'react'
import style from './Fav.module.css'
// import { useFavourites } from "./FavouriteContext";
// import MovieListCard from "./MovieListCard";

// function FavouritePage() {
//   const { favourites } = useFavourites();

//   if (favourites.length === 0) {
//     return <p style={{ textAlign: "center" }}>No favourites yet!</p>;
//   }

function Fav() {
  return (
    <div className={style.FavContainer}>
      <nav>
        <a href="/">Home</a>
      </nav>
      <h1>Favorates</h1>
      
    </div>
  )
}

export default Fav