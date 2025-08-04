import Header from './component/header/Header'
import Navbar from './component/header/Navbar'

import { BrowserRouter, Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import ProductDetails from './Page/ProductDetails/ProductDetails'
import Category from './Page/Category/Category'
import { Toaster } from 'react-hot-toast'
import ScrollToTop from './component/ScrollToTop/ScrollToTop'
import Search from './Page/Search/Search'
import Home from './Page/Home/Home'
import Cart from './Page/Cart/Cart'
import FavItem from './Page/FavItem/FavItem'





function App() {

  return (
    <>
      <Header />
      <Navbar />
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: ' wheat',
          borderRadius: '15px',
          padding: '15px'
        }
      }} />
      <ScrollToTop />
     
        <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Cart' element={<Cart/>} />
         <Route path='/Fav' element={<FavItem/>} />
        <Route path='/search' element={<Search />} />
        <Route path='/products/:id' element={<ProductDetails />} />
        <Route path='/category/:category' element={<Category />} />
      </Routes>
     
    
    </>

  )
}

export default App
