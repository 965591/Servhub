import { motion } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './footer';
import Meta from './Meta';
import ServiceCard from './ServiceCard';


export default function Product({ data }) {


    const [filter, setFilter] = useState(data);


    useEffect(() => {
        setFilter(data)
    }, [])


    return (
        <>
            <div className='d-flex flex-wrap justify-content-evenly mx-4 my-4'>
                {filter.map((product) => {
                    return (
                        <>
                            <div className='pro col-md-3 mb-4'>
                                <div className="card h-100 text-center p-3" key={product.id}>
                                    {/*  */}
                                    <div className="card-body">
                                        <motion.img whileHover={{ scale: 1.1 }} src={product.image} className="card-img-top" alt={product.title} height="200px" width="200px" />
                                        <h5 className="card-title mt-3">
                                            {product.service.substring(0)}</h5>
                                        <p className="card-text"><i class="fa fa-star"></i>{product.rating} ({product.reviews})</p>

                                        <p className="card-text">${product.price}</p>
                                        <Link to={`/homecleaning/${product.id}`} className="btn btn-outline-info">
                                            Check Here </Link>

                                    </div>
                                </div>
                            </div>
                        </>
                    )
                })}
            </div>

        </>

    );

};



