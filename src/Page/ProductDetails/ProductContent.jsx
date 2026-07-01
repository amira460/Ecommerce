import  { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../../component/Context/CartContext'
import toast from 'react-hot-toast'
import { FaStar } from 'react-icons/fa6'
import { FaShoppingCart } from 'react-icons/fa'
 import { FaRegHeart } from 'react-icons/fa'


function ProductContent(product) {
  const { cartitems ,addtocart , removeitem , favitem ,addtofav}  = useContext(CartContext)
const InCart =  cartitems.some(i => i.id=== product.id )
const navigate = useNavigate ()
 console.log(product);
 
  const AddToCartBar = ()=>{
    addtocart(product)
    toast.success(
      <div className="toast-div">
        <img src={product.product.images[0]} alt="" className='toast-img'/>
       
        
        
        <div className="toast-content">
          <h5>{product.product.title}</h5>
          Added To Cart
          <button className="btn" onClick={()=> navigate('/Cart')} >
            View Cart
          </button>
        </div>
      </div>
      ,{duration : 2500}
    )
   }

   const Infav =  favitem.some(i => i.id=== product.id )
 
    const HandleAddToFav = ()=>{
      if (Infav){
        removeitem(product.id )
        toast.error(`  Item Removed From Fav`)
      }
      else{
 addtofav(product)
    toast.success(
      <div className="toast-div">
        <img src={product.images ?.[0] || product.product.images[0]} alt="" className='toast-img'/>
        <div className="toast-content">
          <h5>{product.product.title}</h5>
          Added To Fav
          <button className="btn"onClick={()=> navigate('/Fav')} >
            View Fav
          </button>
        </div>
      </div>
      ,{duration : 2500}
    )
      }
  
   }
  

  return (
     <div className="product-details-item">
          <h1 className="product-details-name">{product.product.title }</h1>

          <h4 className="product-details-stars">
            Rating : <span>{product.product.rating}</span> <FaStar style={{color:'gold'}}/>
          </h4>

          <h4 className="product-details-price">
            Price : $ <span>{product.product.price}</span>
          </h4>
          <h4 className="product-availability">
            AvailabilityStatus : <span>{product.product.
              availabilityStatus}</span></h4>
          
          <h4>

            ReturnPolicy : <span>{product.product.returnPolicy }</span> 

          </h4>
          <h4> Description : <span>{product.product. description }</span> </h4>
         
         <div className="btn">
           <button onClick={ AddToCartBar} className={` ${InCart ? 'In-Cart' : ''}`} >
               <  FaShoppingCart /> 
          </button>
            <button className= {`${Infav ? 'In-fav ': ""}`} onClick={ HandleAddToFav}>
               < FaRegHeart /> 
          </button>
         </div>
        </div>
  )
}

export default ProductContent
