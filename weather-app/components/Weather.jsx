import React, { useState } from "react"
import "../src/weather.css"


export default function Weather() {
   const [location, setLocation] = useState("");
   const [showPayment, setShowPayment] = useState(false);

   function requestPayment() {
     setShowPayment(true)
   }

    return ( 
       <section>
         <h1>Weather App</h1>
            <p>Enter location to check Weather</p>
            <input id="input" 
               type="text" 
               placeholder="Enter city name..."
               value={location}
               onChange={(e) => setLocation(e.target.value)}
               />
            <br />
            <button id="btn" onClick={requestPayment}>Check Weather</button>
            { showPayment && (
               <>
               <p className="Location">There is Weather in {location}</p>
               <div className="payment">
                  <p>Unlock Full Weather Report</p>
                  <p className="price">$5.99</p>
                  <p className="benefits">Get temperatures, conditions & forecasts</p>
                  <button className="payBtn" id="payBtn">Pay $5.99</button>
               </div>
            </>
            )

            }
       </section>
    );
}