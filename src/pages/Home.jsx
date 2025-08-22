import React, { useEffect, useState } from 'react'
import './Home.css'
import { Link } from 'react-router-dom'

function Home() {
    let [category, setCategory] = useState([])
    let [products, setProducts] = useState([])
    useEffect(() => {
        fetch(`https://dummyjson.com/products/categories`).then(a => a.json()).then(b => setCategory(b))
    }, [])
    useEffect(() => {
        fetch(`https://dummyjson.com/products`).then(a => a.json()).then(b => setProducts(b.products))
    })
    return (
        <div>
            {/*Banner section */}
            <section className='banner text-white'>
                <div className="container">
                    <h1>Welcome to Kartmandu</h1>
                    <p>Your one-stop shop for everything!</p>

                    <img className='img2' src="https://imgs.search.brave.com/fVfnVDy_ruZWpviILlLiMAtwub8pxM_5oeZ5xgeQd1k/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzA5LzgyLzI2/LzM2MF9GXzIwOTgy/MjY1M19Gem9mZjA0/Ylo4UUhuc2VGQ0h5/N3ZrTG1XbDFtSURI/Ty5qcGc" alt="shoes" />

                    <img className='img3' src="https://imgs.search.brave.com/iuP5QvXZgK3N4B7Qquv4Po9OFzWGJhcAAznJmsTOoog/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dGhlamFja2V0bWFr/ZXIuY29tL2Nkbi9z/aG9wL2ZpbGVzL01l/bl9zX1dhbHRvbl9C/cm93bl9MZWF0aGVy/X1ZhcnNpdHlfSmFj/a2V0LTJfNDJmNGQ5/Y2ItMDRiZC00NTZh/LTlmZDQtZmM5ZTFl/YmUwNjYwXzEwMjR4/MTAyNC53ZWJwP3Y9/MTc1MDc1MjY2OQ" alt="clothes" />

                    <img className='img4' src="https://imgs.search.brave.com/VcxmyFCKtR8TyIJAx3nsfvQGlAgKqPFbdukdgEheYDY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cy4x/MjNyZi5jb20vNDUw/d20vbmVtZXoyMTA3/NjkvbmVtZXoyMTA3/NjkxOTA2L25lbWV6/MjEwNzY5MTkwNjAw/MDUzLzEyNjU5OTQ2/Ny1jb21wdXRlci1z/aG9wLWxhcHRvcC1j/b25jZXB0LmpwZz92/ZXI9Ng" alt="electronics" />

                    <img className='img5' src="https://imgs.search.brave.com/MnIsITRWeX_DohCIAZ5cAti1MfQCstFyE-Cg_lrBbbA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9ncm9j/ZXJpZXMtaGVhbHRo/eS1lYXRpbmctZm9v/ZC1zaG9wcGluZy1w/YXBlci1iYWctZnJ1/aXQtYmFnLTU4NTg0/ODUwLmpwZw" alt="groceries" />

                    <img className='img6' src="https://imgs.search.brave.com/0d2_VcFZokXtNt7UrNhzw599lf2Xm9lzih_AmYUYb50/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9iaWct/ZnVybml0dXJlLXN0/b3JlLWNvbWZvcnRh/YmxlLXNvZmFzLWlr/ZWEtc2VhdHRsZS0z/MTA2NTUxNS5qcGc" alt="furniture" />
                </div>
            </section>

            {/*Category section*/}
            <section className='cate mt-4'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3">
                            <h4>Category List</h4>
                            <ul class="list-group">
                                {category.map((a) => (
                                    <li className="list-group-item catlist"><Link className='cat' to={`/category/${a.slug}`}>{a.name}</Link> </li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-lg-9">
                            <h4 className='ll'>Latest Products</h4>
                            <div className="dis d-flex flex-wrap">
                                {products.map((a) => (
                                    <div className="latest text-center " key={a.id}>
                                        <img src={a.thumbnail} alt="product image" />
                                        <h6>{a.title}</h6>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
