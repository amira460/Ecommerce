import './Header.css'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'
import { FaRegHeart } from 'react-icons/fa'
import { FaShoppingCart } from 'react-icons/fa'
import { CartContext } from '../Context/CartContext'

function Header() {
  const {cartitems , favitem}= useContext(CartContext)
   const [searchitem,setsearchitem]=useState("")
   const navigate = useNavigate ()
   const HandleSubmit =(e)=> {
    e.preventDefault();
    if(searchitem.trim()){
    navigate(`/search?query=${encodeURIComponent(searchitem.trim()) }`)
   }}
   
   
  return (
   

   <div className="header">
    <div className="container">
      <Link className='logo' to="/"> <  FaShoppingCart /> Ecommerce </Link>


      <form onSubmit={HandleSubmit} className="search">
         <button type='submit' style={{cursor:"pointer"}}><FaSearch/></button>
        <input type="text" id="search" name='search' 
        placeholder='search...' value={searchitem}
         onChange={(e)=>setsearchitem(e.target.value)}/>
      </form>
    



      <div className="header-icons">
        <div className="icons">
           <Link to='/Fav' >
            < FaRegHeart />
            <span className="fav-count">
               {favitem.length}
            </span>
            </Link>
            
        </div>
        <div className="icons">
            <Link to="/Cart" >
            <  FaShoppingCart />
            <span className="fav-count">
               {cartitems.length}
            </span>
            </Link>
        </div>
      </div>
      </div>
      </div>
  )
}

export default Header