import  { useContext } from 'react'
import { CartContext } from '../../component/Context/CartContext'
import Product from '../../component/Product/Product';
function FavItem() {
    const { favitem } = useContext(CartContext)
  return (
    <div className="fav ">
        <div className="container">
            <div className="fav-header">
                <h2 style={{
                   display :'flex',
                   justifyContent :'center',
                   marginTop : '50px ',
                   color:'burlywood'
                }}>
                    Your Favourites ❤️
                </h2>
            </div>
            {
                favitem.length=== 0 ? (
                    <h5>No Favourites!!😒</h5>
                ):(
                    <div className="fav-product category-product">
                       {favitem.map((item,index)=>(
                        <Product item={item} key={index} />
                       ))} 
                    </div>
                )
            }
        </div>
    </div>
  )
}

export default FavItem