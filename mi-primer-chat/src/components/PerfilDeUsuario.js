"use client";
export default function PerfilDeUsuario(props) {
    console.log("PerfilDeUsuario props:", props);
    return (
        <div style={{ border: '1px solid grey', margin: '10px', padding: '10px' }}>
            {/* En lugar de texto fijo, usamos los datos que vienen en las props */}
            <h4>@{props.nombre}</h4> {/*aca se le dice al props que valor va a recibir */}
            <h4>{props.edad}</h4>
            <h4>{props.estaOnline}</h4>

            {/* Añadir esta línea. Funciona como el if */}
            <p style={{color: props.estaOnline ? "green" : "grey"}}>
                {props.estaOnline ? "online" : "offline"}            
            </p>
        </div>
    );
}