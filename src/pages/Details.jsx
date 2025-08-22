import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './Details.css'

function Details() {
    let { id } = useParams()
    let [details, setDetails] = useState([])
    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`).then(a => a.json()).then(b => setDetails(b))
    }, [id])
    return (
        <div>
            <div className="container">
                    <div className="ddeta" key={details.id}>
                        <h4 className='mt-5'>{details.title}</h4>
                        <img src={details.thumbnail} alt="" />                        
                        <p>{details.description}</p>
                    </div>
                    <button className='btn5'>Add to cart</button>
            </div>
        </div>
    )
}

export default Details
