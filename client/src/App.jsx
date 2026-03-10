import React from 'react'
import Navbar from './components/Navbar'
import { Route,Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/favourites' element={<Favourites />} />
        <Route path='/seat-layout' element={<SeatLayout />} />
      </Routes>
    </>
  )
}

export default App