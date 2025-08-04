import Product from "../Product/Product";
import "./Productslide.css";

import { Swiper, SwiperSlide } from 'swiper/react';


import 'swiper/css';
import 'swiper/css/navigation';



import { Autoplay, Pagination, Navigation } from 'swiper/modules';


function ProductSlide({ data , title}) {
  

  return (
    <div className="ProductSlide">
      <div className="container">
        <div className="Productslide-content">
          <h2>{title}</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores,
            molestiae.
          </p>
        </div>
        
        <Swiper 
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }} spaceBetween={10}
         slidesPerView={4} navigation={true}
          modules={[Navigation ,Autoplay]} 
          loop={true}
           className="mySwiper">

{ data.map((item)=>{
    return(
        <SwiperSlide style={{height:'400px'}}><Product item={item} /></SwiperSlide>
    )
})
}
      </Swiper>
        
        
      </div>
    </div>
  );
}

export default ProductSlide;
