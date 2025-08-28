import { motion } from 'framer-motion';
import React, { useState ,useEffect} from 'react';
import { Link } from 'react-router-dom';

import Meta from './Meta';


export default function Product3({data3}) {
   
  
    const [filter, setFilter] = useState(data3);
    
    useEffect (()=>{
        setFilter(data3)  
    },[])

  
        return (
            <>
                <div className='d-flex flex-wrap justify-content-evenly mx-4 my-4'>
                 {filter.map((product3) => {
                    return (
                        <>
                            <div className='pro col-md-3 mb-4'>
                                <div className="card h-100 text-center p-3" key={product3.id}>
                                    {/*  */}
                                    <div className="card-body">
                                        <motion.img whileHover={{scale:1.1}} src={product3.image} className="card-img-top" alt={product3.title} height="200px" width="200px"/>
                                        <h5 className="card-title mt-3">
                                            {product3.service.substring(0)}</h5>
                                        <p className="card-text"><i class="fa fa-star"></i>{product3.rating} ({product3.reviews})</p>
                                      
                                        
                                        <p className="card-text">${product3.price}</p>
                                        <Link to={`/product3/${product3.id}`} className="btn btn-outline-info">Click Here</Link>
                                        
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



