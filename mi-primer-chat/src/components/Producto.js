"use client";
export default function Producto(props) {
    console.log("Producto props:", props);
    return (
        <div style={{ border: '1px solid grey', margin: '10px', padding: '10px' }}>
            {/* En lugar de texto fijo, usamos los datos que vienen en las props */}
            <h4>{props.nombre}</h4> {/*aca se le dice al props que valor va a recibir */}
            <h4>{props.precio}</h4>
            <h4>{props.stock}</h4>

            {/* Añadir esta línea. Funciona como el if */}
            <p style={{ color: props.stock === 0 ? "red" : "inherit" }}>
                {props.stock == 0 && "SIN STOCK"}
            </p>

            <p style={{ color: props.stock && "orange" }}>
                {props.stock > 0 && props.stock < 10 && "ULTIMAS UNIDADES"}
            </p>

            <p>
                {props.stock > 10 && ""}
            </p>
        </div>
    );
}