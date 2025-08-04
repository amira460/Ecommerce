import { useEffect, useState } from "react"
import { CartContext } from "./CartContext"

export default function CartProvider({children}) {

const [favitem,setfavitem]=useState(()=>{
    const savedfavitem = localStorage.getItem('favitem')
    return savedfavitem ? JSON.parse(savedfavitem) : []
})
const addtofav=(item)=>{
  setfavitem((previtems)=> {
    if(previtems.some((i)=> i.id === item.id )) return previtems ;
    return [...previtems,item ]
  })
}
const removeitem = (id)=>{
  setfavitem((previtems)=> previtems.filter((i)=>i.id !== id ))
 }
 useEffect (()=>{
    localStorage.setItem('favitem' , JSON.stringify(favitem)) 
 },[favitem])



const [cartitems,setcartitems]=useState(()=>{
    const savedcart = localStorage.getItem('cartitems')
    return savedcart ? JSON.parse(savedcart) : []
})

const increaseItem = (id)=>{
  setcartitems(previtems => previtems.map(item => item.id ===id ? {...item , quantity: item.quantity+1} : item ))
}

const decreaseItem = (id)=>{
  setcartitems(previtems => previtems.map(item => item.id ===id && item.quantity >1 ? {...item , quantity: item.quantity-1} : item ))
}

const deleteItem = (id)=>{
  setcartitems(previtems => previtems.filter(item => item.id !== id ))
}


const addtocart=(item)=>{
  setcartitems((previtems)=> [...previtems ,{...item ,quantity:1}])
}
 useEffect (()=>{
    localStorage.setItem('cartitems' , JSON.stringify(cartitems)) 
 },[cartitems])
  return (
<CartContext.Provider value={{cartitems , addtocart , increaseItem ,decreaseItem ,deleteItem , addtofav ,favitem ,removeitem}} >
    {children}
</CartContext.Provider>
  )
}