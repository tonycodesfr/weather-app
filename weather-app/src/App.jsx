import Weather from "../components/Weather";
import Payments from "../components/Payments";
import React, { useState } from "react"

export default function App() {

    const [currentPage, setCurrentPage] = useState("weather");
    const [madePayment, setMadepayment] = useState(false);
    const [location, setLocation] = useState("");

    return (
       <>
       {
        currentPage === "weather" && (
            <>
            <Weather changePage = {setCurrentPage} data = {madePayment} cityLocation = {location} setCityLocation = {setLocation}/>
            </>
        )
       }
       {
        currentPage === "Payment" && (
            <>
            <Payments changePage = {setCurrentPage} upDateState = {setMadepayment} />
            </>
        )
       }
       {
        currentPage === "Result" && (
            <>
            <Weather changePage = {setCurrentPage} />
            </>
        )
       }
       
       </>
    );
}