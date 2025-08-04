import React from 'react'

function ProductImg(product) {
  return (
    <div className="product-details-img">
          <div className="master-img">
            <img  id='master' src={product.product.images[0]} alt={product.product.title} />
          </div>
          <div className="client-img">
            {
              product.product.images.map((img, index) => (
                <img src={img} alt={product.product.title} key={index} onClick={()=> document.getElementById('master').src=img} />
              ))
            }
          </div>
        </div>
  )
}

export default ProductImg