import { motion } from 'framer-motion';
import React, { useState ,useEffect} from 'react';
import { Link } from 'react-router-dom';

import Meta from './Meta';


export default function Product2({data2}) {
   
  
    const [filter, setFilter] = useState(data2);
  

    useEffect (()=>{
        setFilter(data2)
    },[])

  
        return (
            <>
                <div className='d-flex flex-wrap justify-content-evenly mx-4 my-4'>
                 {filter.map((product2) => {
                    return (
                        <>
                            <div className='pro col-md-3 mb-4'>
                                <div className="card h-100 text-center p-3" key={product2.id}>
                                    {/*  */}
                                    <div className="card-body">
                                        <motion.img whileHover={{scale:1.1}} src={product2.image} className="card-img-top" alt={product2.title} height="200px" width="200px"/>
                                        <h5 className="card-title mt-3">
                                            {product2.service.substring(0)}</h5>
                                        <p className="card-text"><i class="fa fa-star"></i>{product2.rating} ({product2.reviews})</p>
                                      
                                        
                                        <p className="card-text">${product2.price}</p>
                                       <Link to={`/product2/${product2.id}`} className="btn btn-outline-info">Click Here</Link>
                                        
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



