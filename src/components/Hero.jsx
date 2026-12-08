import React from 'react';
import { ArrowDownCircle } from 'lucide-react';
import heroComputerImg from '../assets/hero-computer.png';

export default function Hero({ onExploreClick }) {
  return (
    <section id="home" className="hero-section">
      {/* Mobile-only seamless studio background extension from hero-computer.png */}
      <img
        src={heroComputerImg}
        alt=""
        aria-hidden="true"
        className="hero-mobile-bg-img"
      />
      <div className="container hero-container">
        <div className="hero-left-content">
          {/* Main Large Heading in White */}
          <h1 className="hero-heading hero-anim-heading">
            लॉगिन कॉम्प्युटर सेंटर
          </h1>

          {/* Description in Clean Lines */}
          <p className="hero-description hero-anim-desc">
            जेजुरी परिसरातील विविध ऑनलाइन आणि डिजिटल सेवांसाठी{' '}<br />
            सोपे व विश्वासार्ह मार्गदर्शन.
          </p>

          {/* Premium White CTA Button */}
          <div className="hero-actions hero-anim-btn">
            <button 
              type="button"
              onClick={onExploreClick} 
              className="btn-hero-white"
            >
              <span>आमच्या सेवा पहा</span>
              <ArrowDownCircle size={20} />
            </button>
          </div>
        </div>
      </div>
      {/* Mobile-only sharp computer image placed below hero text and CTA */}
      <div className="hero-mobile-image-wrap">
        <img
          src={heroComputerImg}
          alt="लॉगिन कॉम्प्युटर सेंटर - डिजिटल सेवा संगणक"
          className="hero-mobile-image"
        />
      </div>
    </section>
  );
}
