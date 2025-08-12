import React, { useEffect, useState } from 'react';
import img from '../assets/image.png';
import '../CSS/Home.css';
import axios from 'axios';
import CV from '../assets/Lakshmanan _B.Tech_IT _2025_compressed.pdf'

const Home = () => {
  const [advise,setAdvise]=useState();
 useEffect(() => {
    const fetchQuote = async () => {
      try {
        let url = "https://randominspirationalquotes.onrender.com";
        let res = await axios.get(url);
        setAdvise(res.data.quote);
      } catch (error) {
        console.log(`I have got this error: ${error}`);
      }
    };

    // Fetch immediately when component mounts
    fetchQuote();

    // Change quote every 2 seconds
    const interval = setInterval(fetchQuote, 10000);

    return () => clearInterval(interval);
  }, []);
  
 const QuoteMessage = () => {
  navigator.clipboard.writeText(advise);
  alert("Copied");
};
  return (
    <div className="home-container">
      {/* Left Column */}
      <div className="left-section">
        <img src={img} alt="profile" />
        <h2 className="name">Lakshmanan C</h2>
        <h3 className="role">Full-Stack Developer</h3>
      </div>

      {/* Right Column */}
      <div className="right-section">
        <p className="quote">
          {`"${advise}"`}
        </p>
        <div className="button-group">
         <a href={CV} download="Lakshmanan_CV.pdf"> <button className="btn primary-btn" >Get Resume</button></a>
          <button className="btn secondary-btn"onClick={QuoteMessage}>Get Quote</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
