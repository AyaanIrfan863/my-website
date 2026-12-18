import "./Banner.css"

const Banner = () => {
  return (
    <div className="hero-banner">
     
      <video 
        className="banner-video" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="https://files.catbox.moe/orv6la.mp4" type="video/mp4" />
      </video>

      <div className="banner-overlay">
        <div className="banner-content">
         
          <h1 className="title">STUDIO FLEECE</h1>
          <p className="description">
          It's juct a sweatsuit until it's not.
          </p>
          <div className="banner-buttons">
            <button className="btn btn-primary"> Explore</button>
            <button className="btn btn-secondary">Watch More</button>
          </div>
        </div>
      </div>
    </div>


    

    
  )
}

export default Banner