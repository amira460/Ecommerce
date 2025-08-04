import "./Header.css";
import React, { useEffect, useState } from "react";

import { BiSolidDownArrow } from "react-icons/bi";
import { Link, useLocation } from 'react-router-dom'

import { AiFillHome } from 'react-icons/ai';



const navlink=[
  {title:"Home ",link:"/"},
 

]
function Navbar() {
 const location=useLocation()
 const [categories , setcategories]=useState([])
 const [opencategory,setopencategory]=useState(false)
useEffect(()=>{
  setopencategory(false)
},[location])

  useEffect (() => {
    fetch('https://dummyjson.com/products/categories')
  .then(response => response.json())
  .then(data => setcategories(data) )
},[])




  return (
  
    <div className="nav">
      <div className="container">
        <div className="navbar-page">
          <div className="nav-category">
            <div className="category-button" onClick={()=> setopencategory(!opencategory)}>
              <p>Categories</p>
              <BiSolidDownArrow />
            </div>
            <div className={`category-list ${opencategory ? "active" : " "}`}>
                  {
                    categories.map((categories )=>(
                    <Link to={`category/${categories.slug}`} key={categories.slug}>
                    {categories.name}
                    </Link>
                  )
                )

                  }
                  
            </div>
          
            </div>
            <div className="nav-link">
               <Link to="/" >  <AiFillHome /> </Link>
             {navlink.map((item)=> (
              <li key={item.link} ><Link to={item.link}> {item.title}</Link></li>
             ))}

          </div>
        </div>
          {/* <div className="nav-icon">
             
             
              <Link to="/" >  <BsPersonFillAdd/> </Link>

            </div> */}
      </div>
    </div>
  );
}

export default Navbar;
