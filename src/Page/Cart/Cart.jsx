import React from 'react'
import { useContext } from 'react'   
import { CartContext } from '../../component/Context/CartContext'
import { FaTrashAlt } from 'react-icons/fa'
import "./Cart.css"

function Cart() {
const {cartitems ,increaseItem ,decreaseItem,deleteItem} = useContext(CartContext)
console.log(cartitems);
const totalprice = cartitems.reduce((currentprice , item) => currentprice + (item.price || item.product.price)* (item.quantity || item.product.quantity) , 0)


  return (
  <div className="cart">
    <div className="cart-order">
        <h1>
            Order Summary
        </h1>
        <div className="cart-items">
         {
            cartitems.length === 0 ? (
                <p> Cart Is Empty </p>
            ) : (
                cartitems.map((item , index) => (
                    <div className="items" key={index}>
                       <div className="image-name">
                        <div className="img-size">
                            <img src={item.images?.[0] || item.product.images[0]} alt='' />
                              {/* <img src={item.thumbnail} alt="" /> */}


                        </div>
                        <div className="cart-content">
                            <h4>{item.title ||item.product.title}</h4>
                           <div className="quantity-control">
                            <button onClick={()=> increaseItem(item.id)}>+</button>
                            <span className="quantity">
                              {item.quantity}
                            </span>
                            <button onClick={()=> decreaseItem(item.id)}>-</button>
                           </div>
                        </div>
                       </div>
                        <button className="delete" onClick={()=> deleteItem(item.id)}>
                           <FaTrashAlt/>
                        </button>
                    </div>
                ))
            )
         }
        </div>
        <div className="cart-button">
            <div className="total-checkout">
                <p>total : <span> ${ totalprice.toFixed(2)}</span> </p>
              <span className=""></span>
            </div>
            <div className="place-order">
                <button type='submit'>Place Order</button>
            </div>
        </div>
    </div>
  </div>
  )
}

export default Cart