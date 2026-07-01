import { Swiper, SwiperSlide } from 'swiper/react';
import ProductSlide from '../../component/ProductSlide/ProductSlide';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './Home.css'
import { PropagateLoader } from 'react-spinners'
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { useEffect, useState } from 'react';
import ScrollBtn from '../../component/ScrollBtn/ScrollBtn';


const categories = [
  "womens-dresses",
  "womens-bags",
  "womens-shoes",
  "womens-watches",
 "sunglasses"
]
function Home() {
  const [productData, setproductData] = useState({})
  const [loading, setloading] = useState(true)
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(`https://dummyjson.com/products/category/${category}`)
            const data = await res.json()
            return { [category]: data.products }
          })
        )
        const Data = Object.assign({}, ...result);
        setproductData(Data)
      }
      catch (error) {
        console.error("fatch error", error)
      }
      finally {
        setloading(false)
      }
    }
    fetchProduct()
  }, [])
  console.log('lasd', productData);

  return (
    <div className="container">
    
      <Swiper
        loop={true}
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper">
        <SwiperSlide>
          <div className="swiper-content">
            <img src="/src/Photo/photo10.webp" alt="" />
          </div>
        </SwiperSlide>
        <SwiperSlide> <div className="swiper-content">
          <img src="/src/Photo/photo4.jpg" alt="" />
        </div></SwiperSlide>
          <SwiperSlide>
          <div className="swiper-content">
            <img src="/src/Photo/photo10.webp" alt="" />
          </div>
        </SwiperSlide>
        <SwiperSlide> <div className="swiper-content">
          <img src="/src/Photo/photo11.webp" alt="" />
        </div></SwiperSlide>
      </Swiper>

      {loading ? (
        <div style={{display:'flex', alignItems:'center', justifyContent:'center' ,height:'100vh' }}><PropagateLoader color="burlywood" /></div>
      ) : (
        categories.map((category) => (
          <ProductSlide key={category} data={productData[category]} title={category.replace("-", " ")} />
        ))
      )}
       <ScrollBtn/>
    </div>
  )
}

export default Home