import React from "react";
import "../about.css";
import { FaLinkedin, FaTwitter } from 'react-icons/fa';


const leaders = [
  {
    name: "Abhiraj Singh Bhal",
    role: "Managing Director & CEO",
    image: "/asset/img1.jpeg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Raghav Chandra",
    role: "Executive Director & CTPO",
    image: "/asset/img2.jpeg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Varun Khaitan",
    role: "Executive Director & COO",
    image: "/asset/img3.jpeg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Abhay Krishna Mathur",
    role: "Chief Financial Officer",
    image: "/asset/img4.jpeg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Mukund Kulashekaran",
    role: "Chief Business Officer - India",
    image: "/asset/img5.jpeg",
    linkedin: "#",
    twitter: null,
  },
  {
    name: "Neha Mathur",
    role: "Chief Human Resources Officer",
    image: "/asset/img6.jpeg",
    linkedin: "#",
    twitter: null,
  },
    {
    name: "Neha Mathur",
    role: "Chief Human Resources Officer",
    image: "/asset/img1.jpeg",
    linkedin: "#",
    twitter: null,
  },
    {
    name: "Neha Mathur",
    role: "Chief Human Resources Officer",
    image: "/asset/img2.jpeg",
    linkedin: "#",
    twitter: null,
  },
];

const AboutUs = () => {
  return (
    <>
    <div className="about-container">
      <h2 className="about-heading">About Us</h2>
      <div className="about-card">
        <h3 className="about-subheading">Who we are</h3>
        <p className="about-description">
         SERVHUB Company operates a technology-driven, full-stack online services
          marketplace for quality driven services and solutions across various home and beauty
          categories. Our platform enables consumers to easily order services, including
          cleaning, pest control, plumbing, carpentry, appliance servicing and repair,
          painting, skincare, hair grooming and massage therapy. These services are delivered
          by trained and independent service professionals at the consumers’ convenience. We
          are focused on enabling delivery of a quality driven, standardized and reliable
          service experience.
        </p>

        <div className="about-stats">
          <div className="stat">
            <h3>48,000+</h3>
            <p>Active Service Professionals*</p>
          </div>
          <div className="stat">
            <h3>13 Million+</h3>
            <p>Consumers**</p>
          </div>
          <div className="stat">
            <h3>59</h3>
            <p>Cities**</p>
          </div>
          <div className="stat">
            <h3>4</h3>
            <p>Countries**</p>
          </div>
        </div>
    
 
      <div className="team-section">
      <h2>Our Leadership Team</h2>
      <div className="team-grid">
        {leaders.map((leader, index) => (
          <div className="card" key={index}>
            <img src={leader.image} alt={leader.name} className="avatar" />
            <h3>{leader.name}</h3>
            <p>{leader.role}</p>
             <div className="twit">
     
        <a href={leaders.linkedin} target="_blank" rel="noopener noreferrer" style={{padding:'10px'}}>
          <FaLinkedin size={20} color="#0A66C2" />
        </a>
    
      
        <a href={leaders.twitter} target="_blank" rel="noopener noreferrer">
          <FaTwitter size={20} color="#1DA1F2" />
        </a>
      
    </div>
          </div>
        ))}
      </div>
    </div>
    </div>
      </div>
    </>
  );
};

export default AboutUs;


