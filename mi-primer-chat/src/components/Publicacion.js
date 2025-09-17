// src/components/Publicacion.js
"use client"

import { useState } from "react";
// Antes: export default function Publicacion() {
// Ahora, aceptamos un parámetro llamado 'props'
export default function Publicacion(props) {
    const [likes, setLikes] = useState(0); // <-- Añadir esta línea
    return (
        <div style={{ border: '1px solid grey', margin: '10px', padding: '10px' }}>
            {/* En lugar de texto fijo, usamos los datos que vienen en las props */}
            <h4>@{props.autor}</h4>
            <p>{props.texto}</p>
            <button onClick={() => setLikes(likes + 1)}>
                Me Gusta 👍 ({likes})
            </button>

            {/* Añadir esta línea. Funciona como el if */}
            {likes > 0 && <p style={{ color: 'green' }}>¡Gracias por tu apoyo!</p>}

            {/* Añadir esta línea para ver la otra opción */} {/*Aca si o si una de las cosas pasa */}
            <h4>{likes > 5 ? '¡Publicación Popular! 🌟' : 'Sé el primero en dar like'}</h4>
        </div>
    );
}