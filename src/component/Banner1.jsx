import "./Banner1.css";

const Banner1 = () => {
  return (
    <div className="studio-banner">

      <img
        className="studio-banner-image"
        src="https://lens.usercontent.google.com/banana?agsi=CmdnbG9iYWw6OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAwZWI6MTplODM5MmYxM2Y2NzAxMDMyOjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAzMjU1ZDAwMzM2ODowMDA2NTgzODZhYzE2NzVmEAIYASIJaW1hZ2UvcG5n"
        alt="Nike Banner"
      />

      <div className="studio-banner-overlay">
        <div className="studio-banner-content">

          <h1 className="studio-title">GIANNIS FREAK 8</h1>

          <p className="studio-description">
            Take the first step to elevating your game.
          </p>

          <div className="studio-buttons">
            <button className="studio-btn studio-btn-primary">Shop</button>
            
          </div>

        </div>
      </div>

    </div>
  );
};

export default Banner1;