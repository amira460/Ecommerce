import React, {  useEffect, useState } from 'react'
import {   useParams } from 'react-router-dom'

import './ProductDetails.css'

 import ProductSlide from '../../component/ProductSlide/ProductSlide'


import ProductContent from './ProductContent'
import ProductImg from './ProductImg'
import { PropagateLoader } from 'react-spinners'
function ProductDetails() {
  
  const { id } = useParams()
  console.log(id);
  const [product, setproduct] = useState(null)
  const [loading, setloading] = useState(true)
  const [relatedProduct, setrelatedProduct] = useState({})
  const [loadingdProduct, setloadingProduct] = useState(true)
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await res.json()
        setproduct(data)
        setloading(false)
      } catch (error) {
        console.error("fatch error", error)
      }
    }
    fetchProduct()
  }, [id])

useEffect(()=>{
  if(!product) return
  fetch(`https://dummyjson.com/products/category/${product.category}`)
  .then((res)=>res.json())
  .then((data)=>{
     setrelatedProduct(data.products) 
  })
 .catch((error)=> console.error(error))
.finally(()=>setloadingProduct(false))
},[product?.category])


  // console.log(product);
  // console.log(relatedProduct);
  // console.log(loadingdProduct);
  if (loading) return  <div style={{display:'flex', alignItems:'center', justifyContent:'center' ,height:'100vh' , width:'100vw' }}><PropagateLoader color="burlywood" /></div>
  if (!product) return <p>product not found </p>
  return (
   
    <div>
      <div className="product-details">
      <div className="container">
        <ProductImg product={product}/>
     
        <ProductContent product={product}/>
      </div>
    </div>
    {
      loadingdProduct ? (
        <div style={{display:'flex', alignItems:'center', justifyContent:'center' ,height:'100vh' , width:'100vw' }}><PropagateLoader color="burlywood" /></div>
      ): ( <ProductSlide key={product.category} data={relatedProduct} title={product.category.replace("-", " ")} />
    )}
    
    
    </div>
  )
}

export default ProductDetails