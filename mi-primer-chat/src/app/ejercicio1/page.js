// src/app/page.js
// importar el componente aquí
import PerfilDeUsuario from "@/components/PerfilDeUsuario";

export default function Home() {
  return (
    <main>
      <h1>Perfiles de Usuarios</h1>

      {/* Usar el componente varias veces con diferentes props */}
      <PerfilDeUsuario  //asi se llama al componente hecho
        nombre="Juan" // se llena el props con un valor, en este caso el nombre
        edad={22} // se llena el props con un valor, en este caso la edad
        estaOnline={true} // se llena el props con el booleano true el cual le da el estilo verde, porque online es verde
      />

      <PerfilDeUsuario 
        nombre="a" 
        edad={24} 
        estaOnline={false} 
      />

      <PerfilDeUsuario 
        nombre="aa" 
        edad={24} 
        estaOnline={true} 
      />
    </main>
  );
}