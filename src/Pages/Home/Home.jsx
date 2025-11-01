import { useState,useEffect } from 'react'
import React from 'react'
import style from './Home.module.css'
import MovieListCard from '../../Components/MovieListCard/MovieListCard'


function Home() {
    let [year, setYear] = useState(0)
    let [response,setResponse] = useState([])
    let [request,setRequest] = useState('')

    let [movieContent, setMovieContent] = useState('')
  
    
  
    function fetchingdata(e){
      e.preventDefault()
  
      // console.log(request,year);
      
  
      fetch(`https://imdb.iamidiotareyoutoo.com/search?q=${request}`)
      .then((res) => res.json())
      .then((res) => { 
        setResponse(res)
        // console.log(response);
        
      })
      .catch((err) => console.log(err))
      // console.log(request);
      
      // console.log(typeof(year));
      // console.log(response);

    //   response.description.map((x) =>{
    //     // console.log(x);
    //     return(
    //         <MovieListCard value={x}/>
    //     )
        
    // })
          }
      
  return (
    <div className={style.homeContainer}>
        <form onSubmit={fetchingdata}>
            <input onChange={(e)=> setRequest(e.target.value.toLowerCase())} type="text" placeholder='Enter the movie name' />
            {/* <input onChange={(e)=> setYear(Number(e.target.value))} type="number" placeholder='Enter the year' /> */}
            <button type='submit'><i class="bi bi-search-heart"></i></button>
        </form>
        {
        response && Array.isArray(response.description) ? (
        response.description.map((x) => (
        <MovieListCard className={style.movielistcard} value={x} />
      ))
    ) : (
      <h1>Waiting for your search request...</h1>
    )
  }
  <a href="/fav" className={style.favIcon}><i class="bi bi-heart-fill"></i></a>
  
    </div>
    
  )
}

export default Home;