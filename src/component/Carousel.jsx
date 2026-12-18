import "./Carousel.css"

function Carousel() {
  return (
    <div className="carousel">
       
      <div className="card">
        <img src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTyjsq7nJNL0pLdksdZ-3_s_gBnqKJkknSDcAiVeYmZWkTHZ6cQ" alt="" />
        <div className="info">
          <h3>Fits Just  Right</h3>
          <p>
            Studio Fleece Comes in three Weight, and two fits.
          </p>
        
        </div>
        
      </div>



    

      <div className="card">
        <img src="https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_391,c_limit/3b731b9b-5918-440c-889c-76cd0d920f38/nike-just-do-it.jpg" alt="" />
        <div className="info">
          <h3>Engineered Softness</h3>
          <p>
            A 5x sueded finish makes every wear feel softer.
          </p>
      
        </div>
      </div>

      <div className="card">
        <img src="https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_391,c_limit/cd470167-457b-474d-b66d-5d9cad6a76ba/nike-just-do-it.jpg" alt="" />
        <div className="info">
          <h3>Holds its shape</h3>
          <p>
          Thoughtful construction keeps our hood looking sharp.
          </p>
          
        </div>
      </div>

    

      <div className="card">
        <img src="https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_391,c_limit/fdbce8a1-0501-42a1-bc1c-8e0ed0070a64/nike-just-do-it.jpg" alt="" />
        <div className="info">
          <h3>Total black</h3>
          <p>
      Made to stay deep black for at least 30 washes.
          </p>
         
        </div>
      </div>
    </div>
  );
}

export default Carousel;