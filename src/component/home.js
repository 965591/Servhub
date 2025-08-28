import React, { useEffect, useState } from 'react'
import Carousel from 'react-bootstrap/Carousel';
import Footer from './footer';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Meta from './Meta';
import Product from './product';
import ApplianceService from './scroll';


export default function Home({ data }) {

    const [filter, setFilter] = useState(data);

    useEffect(() => {

     setFilter(data)

    }, [data])





    return (
        <>
       

            <Meta title='Home'>
                <section>
                    <Carousel>
                        <Carousel.Item interval={1000}>
                            <img
                                className="d-block w-100"
                                src="/asset/item2.jpg"
                                alt="First slide"
                                height="550vh"
                                width="100%"
                            />

                        </Carousel.Item>
                        <Carousel.Item interval={500}>
                            <img
                                className="d-block w-100"
                                src="/asset/item1.jpg"
                                alt="Second slide"
                                height="550vh"
                                width="100%"
                            />
                           
                        </Carousel.Item>
                        <Carousel.Item>
                            <img
                                className="d-block w-100"
                                src="/asset/item3.jpg"
                                alt="Third slide"
                                height="550vh"
                                 width="100%"
                            />
                          
                        </Carousel.Item>
                    </Carousel>
                </section>
                <section>
                    <div className='col-12 mb-5 mt-5'>
                        <h1 className='display-6 fw-bolder text-center'>OUR SERVICES </h1>
                
                        <hr />
                    </div>
                    <div className='containerw '>
                        <h5 style={{padding:'20px'}}>What are you loooking for?</h5>
                            <div className='d-flex flex-wrap justify-content-evenly mx-4'>
                            <div className='col-md-3 mb-4 px-2'>
                                <div className="card1 h-100 text-center p-4">

                                    <motion.img whileHover={{ scale: 1.1 }} src="/asset/house.jpg" className="card-img-top"  height="200px" />
                                    <div className="card-body">
                                        <h5 className="card-title mb-0">
                                            Home cleaning</h5>
                                      
                                        <Link to={"/homecleaning"} className="btn btn-outline-primary mt-2">Click</Link>

                                    </div>
                                </div>
                            </div>
                            <div className='col-md-3 mb-4 px-2'>
                                <div className="card2 h-100 text-center p-4">

                                    <motion.img whileHover={{ scale: 1.1 }} src="/asset/medical.jpg" className="card-img-top"  height="200px" />
                                    <div className="card-body">
                                        <h5 className="card-title mb-0">
                                           Emergency helping</h5>
                                    
                                        <Link to={"/emergency"}className="btn btn-outline-primary mt-2">Click</Link>

                                    </div>
                                </div>
                            </div>
                            <div className='col-md-3 mb-4 px-2'>
                                <div className="card3 h-100 text-center p-4">

                                    <motion.img whileHover={{ scale: 1.1 }} src="/asset/taker.jpg" className="card-img-top"  height="200px" />
                                    <div className="card-body">
                                        <h5 className="card-title mb-0">
                                            Home taker</h5>
                                       
                                        <Link to={"/taker"} className="btn btn-outline-primary mt-2">Click</Link>

                                    </div>
                                </div>
                            </div>
                            <div className='col-md-3 mb-4 px-2'>
                                <div className="card4 h-100 text-center p-4">
                                 <motion.img whileHover={{ scale: 1.1 }} src="/asset/car.jpg" className="card-img-top"  height="200px" />
                                    <div className="card-body">
                                        <h5 className="card-title mb-0">
                                            Bike And Car Wash</h5>
                                     
                                        <Link to={"/car"}className="btn btn-outline-primary mt-2">Click</Link>

                                    </div></div>
                                </div>
                            </div>
                    
                    
                    
                    

                    </div>
                </section>


                <ApplianceService>--</ApplianceService>
                <Footer></Footer>
            </Meta>

        </>

    )
}
