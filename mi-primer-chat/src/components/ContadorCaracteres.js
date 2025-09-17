/*Ejercicio 1: Contador de Caracteres 📝
Objetivo: Crear un componente que controle un campo de texto y muestre en tiempo real cuántos caracteres se han escrito, usando una prop para definir el límite.

Instrucciones:
Creen un nuevo componente en la carpeta src/components llamado ContadorCaracteres.js.

Este componente debe aceptar una prop llamada limite.

Usen useState para crear un estado que guarde el texto de un <textarea>.

Muestren el <textarea> en pantalla.

Debajo del <textarea>, muestren el conteo de caracteres en el formato: Caracteres: [número actual] / [límite].

(Opcional) Hagan que el texto del contador se ponga rojo si el número de caracteres supera el límite.

Usen este componente en cualquier página, pasándole un limite diferente.

Pista: Recuerden conectar el <textarea> al estado usando value y onChange. Para saber el largo de un texto, se usa la propiedad .length.*/



"use client"
import { useState } from "react";

export default function ContadorCaracteres(props) {
    const [texto, setTexto] = useState("");

    return (


        <div>

            <textarea value={texto} onChange={(e) => setTexto(e.target.value)} > </textarea>

            <h3 style={{ color: texto.length > props.limite ? "red" : "white" }}>  {texto.length}/ {props.limite}</h3>

        </div>

    )

}