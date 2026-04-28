import Weather from "../components/Weather";
import React, { useState } from "react"

export default function App() {

    const [currentPage, setCurrentPage] = useState("weather");

    return (
       <>{
        currentPage === "weather" && (
            <Weather />
        )
       }</>
    );
}