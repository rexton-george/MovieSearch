import React, { useState, useEffect, use } from 'react'
import style from './MovieListCard.module.css'
import Fav from '../../Pages/Fav/Fav'

function MovieListCard(props) {
  const [title, setTitle] = useState('')
  const [actor, setActor] = useState('')
  const [aka, setAka] = useState('')
  const [imgurl, setImgUrl] = useState('')
  const [year, setYear] = useState('')
  let [Fav, setFav] = useState(false)
  const [FavClass, setFavClass] = useState('bi bi-star')
  let [FavMovie,setFavMovie] = useState([])
  let [newFavMovie,setnewFavMovie] = useState({})
  let [id,setID] = useState('')

  useEffect(() => {
    if (props.value) {
      setActor(props.value['#ACTORS'] || '')
      setAka(props.value['#AKA'] || '')
      setImgUrl(props.value['#IMG_POSTER'] || '')
      setTitle(props.value['#TITLE'] || '')
      setYear(props.value['#YEAR'] || '')
      setFav(false)
    }
  }, [props.value]) // this will run only when props.value changes

  const changeClass = () =>{
    if(FavClass == "bi bi-star"){
      setFavClass("bi bi-star-fill")
      addFav()

    }
    else{
      setFavClass("bi bi-star")
      removeFav()
    }
    

  }

  const removeFav = () =>{
    setID(actor)
    setFavMovie(prev => prev.filter(FavMovie => FavMovie.id !== id));
  }

  const addFav = () => {
      setnewFavMovie({'ACTORS':actor,'AKA':aka,'POSTER':imgurl,'TITLE':title,'YEAR':year})
      console.log(newFavMovie)
      setFavMovie(prev=>[
        ...prev,newFavMovie
      ])
  }

  

  return (
    <div className={style.card}>
      <img src={imgurl} alt="Sorry we couldn't find the poster of the movie" />
      <div className={style.content}>
      <i onClick={
        changeClass
        } class={FavClass}></i>
        <h1>Title: {title}</h1>
        <h3>Actor: {actor}</h3>
        <h3>{aka}</h3>
        <a href = {`https://en.wikipedia.org/wiki/${aka}`} >know more</a>
      </div>
    </div>
  )
}

export default MovieListCard
