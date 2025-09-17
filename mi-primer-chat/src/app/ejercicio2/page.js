// src/app/page.js
// importar el componente aquí
import Producto from "@/components/Producto";

export default function Aaa() {
  return (
    <main>
      <h1>Productos</h1>

      {/* Usar el componente varias veces con diferentes props */}
      <Producto  //asi se llama al componente hecho
        nombre="a" // se llena el props con un valor, en este caso el nombre
        precio={22111} // se llena el props con un valor, en este caso la edad
        stock={0} // se llena el props con el booleano true el cual le da el estilo verde, porque online es verde
      />

      <Producto  //asi se llama al componente hecho
        nombre="b" // se llena el props con un valor, en este caso el nombre
        precio={22333} // se llena el props con un valor, en este caso la edad
        stock={5} // se llena el props con el booleano true el cual le da el estilo verde, porque online es verde
      />

      <Producto  //asi se llama al componente hecho
        nombre="c" // se llena el props con un valor, en este caso el nombre
        precio={222} // se llena el props con un valor, en este caso la edad
        stock={15} // se llena el props con el booleano true el cual le da el estilo verde, porque online es verde
      />
    </main>
  );
}