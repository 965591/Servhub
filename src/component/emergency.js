import { motion } from 'framer-motion';
import React, { useState ,useEffect} from 'react';
import { Link } from 'react-router-dom';

import Meta from './Meta';


export default function Product1({data1}) {
   
  
    const [filter, setFilter] = useState(data1);
  

    useEffect (()=>{
        setFilter(data1)  
    },[])

  
        return (
            <>
                <div className='d-flex flex-wrap justify-content-evenly mx-4 my-4'>
                 {filter.map((product1) => {
                    return (
                        <>
                            <div className='pro col-md-3 mb-4'>
                                <div className="card h-100 text-center p-3" key={product1.id}>
                                    {/*  */}
                                    <div className="card-body">
                                        <motion.img whileHover={{scale:1.1}} src={product1.image} className="card-img-top" alt={product1.title} height="200px" width="200px"/>
                                        <h5 className="card-title mt-3">
                                            {product1.service.substring(0)}</h5>
                                        <p className="card-text"><i class="fa fa-star"></i>{product1.rating} ({product1.reviews})</p>
                                      
                                        
                                        <p className="card-text">${product1.price}</p>
                                        <Link to={`/product1/${product1.id}`} className="btn btn-outline-info">Click Here</Link>
                                        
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



