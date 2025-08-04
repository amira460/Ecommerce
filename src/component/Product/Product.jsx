
import {FaStar , FaRegStarHalfStroke} from 'react-icons/fa6'
import { FaRegHeart } from 'react-icons/fa'
import { FaShoppingCart,FaShare } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../Context/CartContext';
import toast from 'react-hot-toast';


function Product({item}) {
  const navigate = useNavigate ()
  const {cartitems , addtocart ,favitem , addtofav,removeitem} = useContext(CartContext)
  console.log(cartitems);
   const InCart =  cartitems.some(i => i.id=== item.id )
   const AddToCartBar = ()=>{
    addtocart(item)
    toast.success(
      <div className="toast-div">
        <img src={item.images [0]} alt="" className='toast-img'/>
        <div className="toast-content">
          <h5>{item.title}</h5>
          Added To Cart
          <button className="btn"onClick={()=> navigate('/Cart')} >
            View Cart
          </button>
        </div>
      </div>
      ,{duration : 2500}
    )
   }
 const Infav =  favitem.some(i => i.id=== item.id )
 
    const HandleAddToFav = ()=>{
      if (Infav){
        removeitem(item.id )
        toast.error(`  Item Removed From Fav`)
      }
      else{
 addtofav(item)
    toast.success(
      <div className="toast-div">
        <img src={item.images [0]} alt="" className='toast-img'/>
        <div className="toast-content">
          <h5>{item.title}</h5>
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
    <div className={`product  ${InCart ? 'In-Cart' : ''}`}>
      <Link to={`/products/${item.id}`}>
      <p className="check-cart" style={{fontSize:'15px'}}>In Cart ✅</p>
       <div className="product-img">
        <img src={item.images?.[0] || item.product.images[0]} alt="" />
      </div>
      <h5 className="product-name">
         {item.title ||item.product.title}
      </h5>
      <div className="product-star">
         <FaStar/>
           <FaStar/>
             <FaStar/>
               <FaStar/>
                 <FaRegStarHalfStroke/>
      </div>
      <h5 className="product-price">
        ${item.price}
      </h5>
      <div className="product-icon">
       <span className= {`${Infav ? 'In-fav ': ""}`} onClick={ HandleAddToFav}><FaRegHeart /></span> 
        <span className='item-in-cart' onClick={ AddToCartBar}><FaShoppingCart /></span>
      </div> </Link>
    </div>
  )
}

export default Product
