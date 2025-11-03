import React, { Suspense } from 'react'
import {Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Pages/Home';
import About from './components/Pages/About';
import Products from './components/Pages/Products';
import ProductDetails from './components/Pages/ProductDetails';



const App = () => {
  return (
    <>
    <Navbar/>
    <Suspense fallback={<div className='container'>Loading...</div>}>
    <Routes>
        <Route  path="/" element={<Home />} />
         <Route  path="/about"   element={<About />}  />  
        <Route path="/products"  element={<Products />} />     
        <Route path="/products/:slug"  element={<ProductDetails />} />     
    </Routes>
    </Suspense>
    </>
  )
}

export default App;
