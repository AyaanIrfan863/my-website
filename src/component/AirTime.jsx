import "./AirTime.css";
import hero1 from "../assets/hero1.png";

function AirTime() {
  return (
    <section className="airtime">

      <div className="airtime-top">
        <img
          className="nba-logo"
          src="https://upload.wikimedia.org/wikipedia/en/0/03/National_Basketball_Association_logo.svg"
          alt="NBA"
        />

        <span className="dot"></span>

        <h1>AIR TIME</h1>

        <img
          className="nike-logo"
          src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
          alt="Nike"
        />
      </div>

  <div className="airtime-banner">
  <img src={hero1} alt="Hero" className="banner-image" />

  <div className="banner-content">
    <h1 className="title">ROAD TO PEACH JAW</h1>

    <p className="description">
    Everything about Nike EYBL is earned, not given. Follow the journey of tomorrow's brightest stars.
    </p>

    <div className="banner-buttons">
      <button className="btn btn-primary">Explore EYBL</button>
    </div>
  </div>
</div>
    </section>
  );
}

export default AirTime;