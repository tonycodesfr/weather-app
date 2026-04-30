import React, { useState, useEffect } from "react"
import Parameters from "./Parameters";
import "../src/weather.css"


export default function Weather({changePage, data, cityLocation, setCityLocation}) {
   // const [location, setLocation] = useState("");
   const [showPayment, setShowPayment] = useState(false);
   const [TempPar, setTemPar] = useState("");
   const [HumidityPar, setHumidityPar] = useState("");
   const [windSpeedPar, setWindSpeedPar] = useState("");
   const [ConditionPar, setConditionPar] = useState("");
   const [parametersReady, setParameterReady] = useState(false);
   // const [madePayment, setMadepayment] = useState(false);

   function requestPayment() {
      if (cityLocation) {
         setShowPayment(true);
      } else {
         alert("Please enter a city")
      }
   }
   
   function makePayments() {
      changePage("Payment");
   }


    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityLocation}&appid=${apiKey}&units=metric`;


   async function fetchWeatherParameters() {

      if (!cityLocation) {
         return
      } else {
             try {
         const res = await fetch(url);

         if (res.ok) {
            const weatherParameters = await res.json(); 
            setTemPar(weatherParameters.main.temp);
            setHumidityPar(weatherParameters.main.humidity);
            setConditionPar(weatherParameters.weather[0].description)
            setWindSpeedPar(weatherParameters.wind.speed);
            setParameterReady(true);

         } else {
            throw new Error(`HTTP Erros ${res.status}`)
         }
      } catch (error) {
            console.log("Error Details", error)
      }
      }

     
   }
      useEffect(() => {    
         if (data) {
               fetchWeatherParameters();
         }
      },[data])



    return ( 
       <section className="weather-section">
         <h1>Weather App</h1>
            <p>Enter location to check Weather</p>
            <input id="input" 
               type="text" 
               placeholder="Enter city name..."
               value={cityLocation}
               onChange={(e) => setCityLocation(e.target.value)}
               />
            <br />
            <button id="btn" onClick={requestPayment}>Check Weather</button>
            { showPayment && (
               <>
                  <p className="Location">There is Weather in {cityLocation}</p>
                  <div className="payment">
                     <p>Unlock Full Weather Report</p>
                     <p className="price">$5.99</p>
                     <p className="benefits">Get temperatures, conditions & forecasts</p>
                     <button className="payBtn" id="payBtn" onClick={makePayments}>Pay $5.99</button>
                  </div>
               </>
            )
            }

            { data && (
               <>
                     
                     <p id="cur-wea-loc">Current Weather In {cityLocation}</p>
                     <p id="pre-unl">Premium Unlocked</p>
                     <Parameters name = "Temperature" value = {TempPar}/>
                     <Parameters name = "Humidity" value = {HumidityPar}/>
                     <Parameters name = "Wind Speed" value = {windSpeedPar}/>
                     <Parameters name = "Description" value = {ConditionPar}/>                     
               </>
            )}
       </section>
    );
}