import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Product from '../../component/Product/Product'
import { PropagateLoader } from 'react-spinners'

function Search() {

   
    const query = new URLSearchParams(useLocation().search).get("query")

    const [loading, setloading] = useState(true)
    const [Result, setResult] = useState([])
    useEffect(() => {
        const fetchResult = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/search?q=${query}`)
                const data = await res.json()
                setResult(data.products || [])
            } catch (error) {
                console.error("fatch error", error)
            }
            finally {
                setloading(false)
            }
        }
        if (query) { fetchResult() }
    }, [query])

    return (
        <div className="Search">
            <div className="container">
                <div className="Productslide-content">
                    <h2 style={{ fontStyle: 'italic' }}>Result For : {query}</h2>

                </div>
                <div className="category-product">
                    {loading ? (
                         <div style={{display:'flex', alignItems:'center', justifyContent:'center' ,height:'100vh' , width:'100vw' }}><PropagateLoader color="burlywood" /></div>
                    ) : 
                    Result.length >0 ?(
                        
                        Result.map((item, index) => (
                            <Product item={item} key={index} />))

                    ): <h5 style={{fontSize:'25px' , fontWeight:'bold', display:'flex' , alignItems:'center' , width:'100wh'}}>Not Result Found !! 😒</h5>
                    }
                </div>

            </div>
        </div>
    )
}

export default Search
