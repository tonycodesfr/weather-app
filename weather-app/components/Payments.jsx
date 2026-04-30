import "../src/payments.css"
import React, {useState} from "react";

export default function Payments({changePage, upDateState}) {

    const [pay, setPay] = useState(false);
    const [paid, setPaid] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    function payMoney() {
        setPay(true);
        setIsLoading(true);

        setTimeout( () => {
            setIsLoading(false);
            setPaid(true);
        },2000)

        setTimeout( () => {
           upDateState(true)
           closePage();

        },3000)
    }
    function closePage() {
        changePage("weather")
    }

    return ( 
       <section className="Payment-section">
            <div className="head">
                <h1 id="sec-pay">Secure Payment</h1>
                <button id="close" onClick={closePage}>X</button>
            </div>
        {
            !pay && (
                <>
                    <div className="amount">
                    <p>Total Amount</p>
                    <p>$5.99</p>
                </div>
                <div className="card-number">
                    <p>CARD NUMBER</p>
                    <input type="text" placeholder="4242 4242 4242 4242" />
                </div>
                <div className="info">
                    <div className="date">
                        <p>EXPIRY DATE</p>
                        <input type="text" placeholder="MM / YY"/>
                    </div>
                    <div className="cvc">
                        <p>CVC</p>
                        <input type="text" placeholder="..."/>
                    </div>
                </div>
                <button onClick={payMoney}>Pay $5.99</button>
           </> )
        }   
        {pay && (
            <>
                <div className="amount">
                    <p>Total Amount</p>
                    <p>$5.99</p>
                </div>    
               { isLoading && ( <>
               <div className="spinner"></div>
                <p id="loading-text">Processing Payment...</p>
               </>)}
                
            </>
        )}
        { paid && (
            <>
                    {/* <i className="fa-solid fa-circle-check" style={{ color: rgb(99, 230, 190) }}></i> */}
                    <i className="fa-solid fa-circle-check" style={{ color: "rgb(99, 230, 190)" }}></i>
                    <h2 id="pay-suc-msg">Payment Succesful</h2>
                    <p id="cont">Unlocking Weather data</p>
            </>
        )}
            <p>Secured by <span>Stripe</span></p>
       </section>
    );
}