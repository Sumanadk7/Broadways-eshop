import React, { useEffect, useState } from 'react'
import './Category.css'
import { Link, useParams } from 'react-router-dom'

function Category() {
    let { cid } = useParams()
    let [data, setData] = useState([])
    useEffect(() => {
        fetch(`https://dummyjson.com/products/category/${cid}`).then(a => a.json()).then(b => setData(b.products))
    }, [cid])
    return (
        <div>
            <section className=' text-black mt-4'>
                <div className="container">
                    <h2 className='mb-5'>Category of {cid}</h2>
                    <div className="d-flex flex-wrap gap-4  ">
                        {data.map((a) => (
                            <div className="card shadow text-center" key={a.id}>
                                <img src={a.thumbnail} alt="" />
                                <h6> {a.title}</h6>
                                <Link className='ded' to={`/details/${a.id}`}><button className='btn4'>View details</button></Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Category
