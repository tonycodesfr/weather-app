import "../src/parameter.css"
export default function Parameters({name, value}) {

    return (
       <section className="parameter-section">
            <p id="namePara">{name}</p>
            <p id="valuePara">{value}</p>
       </section>
    );
}