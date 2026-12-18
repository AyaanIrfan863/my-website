import React from 'react';
import './Skim.css';

const Skim = () => {
  return (
    <div className="box">
    <div className="banner-item banner-logo banner-logo-wrapper">
    
      <div className="logo-svg-container">
        <svg 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
          className="nike-swoosh"
        >
          <path 
            stroke="#332a2c" 
            strokeWidth="1.5" 
            strokeLinejoin="round" 
            strokeLinecap="round"
            fill="#332a2c"
            d="M21.71 6.36c-2.84 3.03-9.17 8.36-12.75 9.77-1.48.58-2.61.64-3.32.18-.74-.47-.98-1.46-.66-2.73.35-1.39 1.4-3.08 2.68-4.43.34-.36.12-.95-.36-.85-2.22.48-4.49 2.08-5.46 4.02-.79 1.58-.76 3.23.09 4.36 1.05 1.4 3.01 1.76 5.46.99 4.67-1.47 11.51-7.16 14.67-10.74.34-.39-.06-.93-.35-.57z"
          />
        </svg>
      </div>

      {/* SKIMS Text Logo */}
      <div className="banner-logo-container">
        <span className="skims-text">
          Skims
        </span>
      </div>
    </div>
          <div className="imag">
          <div className="lef">
  <img
    src="https://cdn.shopify.com/s/files/1/0259/5448/4284/files/NIKESKIMS-ONEPIECE-IR5062-241-WA_0030-FR.webp?v=1784931618"alt=""/>

  <div className="content">
    <h1>studio fit. check.</h1>
    <p>New NikeSKIMS Performance Styles.</p>
    <button>Shop Now</button>
    </div>
  </div>
            <div className="right-top">
                <img src="https://static.nike.com/a/images/f_auto,cs_srgb/w_1536,c_limit/cb539a32-ff46-4e7c-9225-5855d74a1154/introducing-nikeskims-body-obsessed.jpg" alt="" srcset="" />
            </div>
            <div className="right-bottom">
                <img src="https://static.nike.com/a/images/w_960,h_960,c_fill,f_auto/24d61b93-9e92-48ae-aac8-4b45c28be6f2/image.jpg" alt="" srcset="" />
            </div>
             </div>
        
    </div>
  );
};

export default Skim;