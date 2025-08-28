
import React, { useState, useEffect } from "react";
import Home from "./component/home";
import Product from "./component/homecleaning";
import Footer from "./component/footer";
import About from "./component/about";
import { Nav, Navbar, Container, Button } from "react-bootstrap";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Login from "./component/login";
import Register from "./component/register";
import Product1 from "./component/emergency";
import Product2 from "./component/taker";
import Product3 from "./component/car";
import ContactUs from "./component/ContactUs";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import ServiceCard from "./component/ServiceCard";



// ...other imports remain the same

 export const car=[ { "image" :"/asset/Bike Service.jpg", "service": "Bike Service", "rating": 4.79, "reviews": "112K", "price": "₹1,098", }, { "image" :"/asset/bike wash.jpg", "service": "Bike Wash", "rating": 4.79, "reviews": "46K", "price": "₹1,498" }, { "image" :"/asset/bike punch.jpg", "service": "Bike Puncture Service", "rating": 4.79, "reviews": "2.6M", "price": "₹1,016", "original_price": "₹1,098" }, { "image" :"/asset/bike break.jpg", "service": "Bike Break Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/car wash.jpg", "service": "Car wash Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/car break.jpg", "service": "Car Wash Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/car.jpg", "service": "Car Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, 
  { "image" :"/asset/tire.jpg", "service": "Tire Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" } ]
 export  const taker=[ { "image" :"/asset/nurse.jpg", "service": "home Nurse Service", "rating": 4.79, "reviews": "112K", "price": "₹1,098", }, { "image" :"/asset/physio.jpg", "service": "physiotherapist Test", "rating": 4.79, "reviews": "46K", "price": "₹1,498" }, { "image" :"/asset/spa.jpg", "service": "Spa Service", "rating": 4.79, "reviews": "2.6M", "price": "₹1,016", "original_price": "₹1,098" }, { "image" :"/asset/medi.jpg", "service": "Medical Equipment Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/baby.jpg", "service": "Mother & baby care service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/maid.jpg", "service": "HomeMaid Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/study.jpg", "service": "Tutor Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/cook.jpg", "service": "Cook Service", "rating": 4.77, "reviews": "1.7M", "price": "₹799" } ]
export  const emergency=[ { "image" :"/asset/ambu.jpg", "service": "Ambulance Service ", "rating": 4.79, "reviews": "112K", "price": "₹1,098", }, { "image" :"/asset/blood.jpg", "service": "Blood Test", "rating": 4.79, "reviews": "46K", "price": "₹1,498" }, { "image" :"/asset/emer.jpg", "service": "Emergency Service", "rating": 4.79, "reviews": "2.6M", "price": "₹1,016", "original_price": "₹1,098" }, { "image" :"/asset/cardia.jpg", "service": "cardiology specialist", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/pedia.jpg", "service": "pediatrist specialist", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/ear.jpg", "service": "ear specialist", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/ortho.jpg", "service": "Ortho specialist", "rating": 4.77, "reviews": "1.7M", "price": "₹799" }, { "image" :"/asset/gyno.jpg", "service": "gynaogologist specialist", "rating": 4.77, "reviews": "1.7M", "price": "₹799" } ]
export  const vip = [{"id":1, "image": "/asset/tap.jpg", "id":2 , "service": "Tap repair", "rating": 4.82, "reviews": 133000, "price": 139 }, { "image": "/asset/fan.jpg", "service": "Fan repair (ceiling/exhaust/wall)", "rating": 4.82, "reviews": 102000, "price": 199 }, { "image": "/asset/switch.jpg", "service": "Switch/socket replacement", "rating": 4.86, "reviews": 67000, "price": 109 }, { "image": "/asset/flush.jpg", "service": "Flush tank repair (external PVC)", "rating": 4.79, "reviews": 78000, "price": 169 }, { "image": "/asset/door.jpg", "service": "Minor wooden door repair", "rating": 4.82, "reviews": 50000, "price": 179 }, { "image": "/asset/pest.jpg", "service": "Pest control (includes utensil removal)", "rating": 4.79, "reviews": "112K", "price": "₹1,098", }, { "image": "/asset/appart.jpg", "service": "Apartment pest control (includes utensil removal)", "rating": 4.79, "reviews": "46K", "price": "₹1,498" }, { "image": "/asset/bathroom.jpg", "service": "Intense cleaning (2 bathrooms)", "rating": 4.79, "reviews": "2.6M", "price": "₹1,016", "original_price": "₹1,098" },]
  



function App() {
 return (
    <HashRouter basename="/">
      <MainApp vip={vip} car={car} emergency={emergency} taker={taker} />
    </HashRouter>
  );
}

function MainApp({ vip, emergency, taker, car }) {
  
  const [user, setUser] = useState(null);
  console.log(user,!user)
  
  // Check if user is logged in (from localStorage)
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (loggedIn && storedUser) {
      setUser(storedUser);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setUser(null);
    window.location.href = "/#/login"; // redirect to login
  };

  return (
    <div>
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container className="nav-container">
          <Navbar.Brand className="contant Brand_title">
            <img
              alt="logo"
              src="/asset/loho.jpg"
              width="40"
              height="40"
              className="d-inline-block align-top rounded-circle loho"
            />
            SERVHUB
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="txt me-auto">
              <Nav.Link as={Link} to="/home">Home</Nav.Link>
              <Nav.Link as={Link} to="/homecleaning">Service</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            </Nav>

            <div className="buttons">
              {!user ? (
                <>
                  <Button variant="outline-primary" style={{ marginLeft: "200px" }}>
                    <Link to="/login"><i className="fa fa-sign-in me-1"> Login</i></Link>
                  </Button>
                  <Button variant="outline-primary" style={{ marginLeft: "10px" }}>
                    <Link to="/register"><i className="fa fa-user-plus me-1"> Register</i></Link>
                  </Button>
                </>
              ) : (
                <>
                  <span className="text-white me-3">Welcome, {user.username}</span>
                  <Button variant="outline-danger" onClick={logout}>
                    Logout
                  </Button>
                </>
              )}
             <Button variant="outline-primary" style={{ marginLeft: "200px" }}>
                    <Link to="/login"><i className="fa fa-sign-in me-1"> Add to Cart</i></Link>
                  </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home data={vip} />} />
        <Route path="/home" element={<Home data={vip} />} />
        <Route path="/homecleaning" element={<Product data={vip} />} />
        <Route path="/emergency" element={<Product1 data1={emergency} />} />
        <Route path="/taker" element={<Product2 data2={taker} />} />
        <Route path="/car" element={<Product3 data3={car} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/homecleaning/:id" element={<ServiceCard />} />
      </Routes>
    </div>
  );
}

export default App;

