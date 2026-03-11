import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route,Routes,useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import Favourites from './pages/Favourites'
import SeatLayout from './pages/SeatLayout'
import MyBookings from './pages/MyBookings'
import { Toaster } from 'react-hot-toast'

const App = () => {
const isAdminRoute = useLocation().pathname.startsWith('/admin');

  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/movie/:id' element={<MovieDetails />} />
        <Route path='/favourites' element={<Favourites />} />
        <Route path='/my-bookings' element={<MyBookings />} />
        <Route path='/movie/:id/:date' element={<SeatLayout />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App