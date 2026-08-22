import React from 'react'
import { Route, Routes, Link } from 'react-router-dom'

// Pages
import HomePage from './pages//homePage'
import ProductPage from './pages/productPage'
import CartPage from './pages/cartPage'

// Components
import Navbar from './components/navbar'
import Footer from './components/footer'

const App = () => {
  return (
    <>
    <div className="">
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/product/:id' element={<ProductPage/>} />
        <Route path='/cart' element={<CartPage/>}/>
      </Routes>
      <Footer/>
    </div>
      
    </>
  )
}

export default App
