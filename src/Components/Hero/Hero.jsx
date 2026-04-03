import React from 'react';
import './Hero.css';
import hero_image from '../Assets/hero_image.png';
import arrow from '../Assets/arrow.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <p>nouvelles <br /> collections <br /> pour tous</p>
        <Link to="/womens">
          <div className="hero-latest-btn">
            <div>Nouvelle Collection</div>
            <img src={arrow} alt="arrow" />
          </div>
        </Link>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="hero" />
      </div>
    </div>
  );
};

export default Hero;
