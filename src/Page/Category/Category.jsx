import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Product from '../../component/Product/Product';
import './Category.css'
import { PropagateLoader } from 'react-spinners'
function Category() {
    const {category }= useParams()
    console.log(category);
    const [categoryproduct,setcategoryproduct]=useState({})
    const [loading, setloading] = useState(true)
    useEffect(()=>{
        fetch(`https://dummyjson.com/products/category/${category}`)
        .then((res)=>res.json())
  .then((data)=>{
    setcategoryproduct(data) 
  })
    .catch ((error) =>
        console.error( error))
      .finally(()=>setloading(false))
    },[category])
    console.log(categoryproduct);
    
  return (
   <div className="category">
    <div className="container">
          <div className="Productslide-content">
          <h2>{category}</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores,
            molestiae.
          </p>
        </div>
        <div className="category-product">
            {loading ? (
        <div style={{display:'flex', alignItems:'center', justifyContent:'center' ,height:'100vh' , width:'100vw' }}><PropagateLoader color="burlywood" /></div>
      ) : (
            categoryproduct.products.map((item,index)=>(
               <Product item={item} key={index} />
            )

              ))}
        </div>
      
    </div>
   </div>
  )
}

export default Category
