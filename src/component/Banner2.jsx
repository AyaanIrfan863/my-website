import "./Banner2.css"

const Banner2 = () => {
  return (
    <div className="main-top">
      <div className="run-nike">
        <img src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSrBQh8iMqkT1VHTLFgRrxlU7lG5RfcV5p_opcI6GUBEqa55Z2J" alt="" srcset="" />
      </div>

 <div className="hero-banner">
     
      <video 
        className="banner-video" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="https://files.catbox.moe/vb3fzb.mp4" type="video/mp4" />
      </video>

      <div className="banner-overlay">
        <div className="banner-content">
         
          <h1 className="title">DON'T LOSE YOUR COOL</h1>
          <p className="description">
            Aero-FIT: Air conditioning for Athletes.
          </p>
          <div className="banner-buttons">
            <button className="btn btn-primary"> Explore</button>
            <button className="btn btn-secondary">Watch </button>
          </div>
        </div>
      </div>
    </div>


    </div>
  )
}

export default Banner2
