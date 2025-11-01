import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter} from 'react-router-dom'
import {Routes, Route} from 'react-router-dom'

import Home from './Pages/Home/Home'
import Fav from './Pages/Fav/Fav'

function App() {

  
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/fav' element={<Fav/>}/>
      </Routes>    
    </BrowserRouter>

      {/* <FavouriteProvider>
        <MovieListCard />
        <Fav />
    </FavouriteProvider> */}
    </>
  )
}

export default App
