import "./Sale.css";

function Banner() {
  return (
   
      <div className="promo-banner">

      <div className="banner-item">
        BACK TO SCHOOL SALE
      </div>

    
      <div className="banner-item banner-text-multiline">
        <span>EXTRA 25% OFF</span>
        <span>SELECT STYLES</span>
      </div>

      <div className="banner-item banner-logo">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.71 6.36c-2.84 3.03-9.17 8.36-12.75 9.77-1.48.58-2.61.64-3.32.18-.74-.47-.98-1.46-.66-2.73.35-1.39 1.4-3.08 2.68-4.43.34-.36.12-.95-.36-.85-2.22.48-4.49 2.08-5.46 4.02-.79 1.58-.76 3.23.09 4.36 1.05 1.4 3.01 1.76 5.46.99 4.67-1.47 11.51-7.16 14.67-10.74.34-.39-.06-.93-.35-.57z"/>
        </svg>
      </div>

      <div className="banner-item">
        CODE: DAYONE
      </div>
    </div>

    
  );
}

export default Banner;