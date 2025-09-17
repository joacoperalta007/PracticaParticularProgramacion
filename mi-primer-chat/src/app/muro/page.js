"use client";
import styles from "../page.module.css"; // Podemos reusar los estilos de la página principal
import Publicacion from '@/components/Publicacion'; // Asumo que Publicacion.js ya existe
import { useState, useEffect } from 'react';

export default function MuroPage() {
    const [publicaciones, setPublicaciones] = useState([]);


    useEffect(() => { //vacio es porque se inicializa al renderizar la pagina.
        
        // El código que pongamos aquí adentro se ejecutará
        // en el momento que especifiquemos.
        async function cargarPublicaciones() {
            console.log("Haciendo el pedido..."); // Un mensaje para saber que el botón funciona

            // 1. Usamos 'fetch' para pedir los datos a la URL y esperamos la respuesta.
            const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');

            // 2. La respuesta viene en un formato especial. La convertimos a JSON, que JavaScript entiende.
            const datos = await respuesta.json();

            // 3. ¡Paso clave! Mostramos los datos en la consola para revisar que llegaron bien.
            console.log("¡El pedido llegó!", datos);

            // 4. Guardamos los datos que llegaron en nuestro "carrito" (el estado).
            setPublicaciones(datos);
        }
        console.log("La página ha cargado. ¡Llamando a la API!");
        cargarPublicaciones();
    }, []); // <-- ¡Este array vacío es la clave!


    return (
        <main className={styles.main}>
            <h1>Muro de Novedades (Datos desde Internet)</h1>
            {/* 👇 Aquí empieza la magia del .map() 👇 */}
            <div>
                {publicaciones.map((pub) => (
                    // Por cada publicación ('pub') en la lista, creamos un componente.
                    <Publicacion
                        key={pub.id}         // 1. La 'key' única y obligatoria para las listas.
                        autor={pub.title}   // 2. Pasamos el ID del autor a la prop 'autor'.
                        texto={pub.body}     // 3. Pasamos el cuerpo del post a la prop 'texto'.
                    />
                ))}
            </div>
        </main>
    );


}