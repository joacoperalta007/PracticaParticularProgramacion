// src/app/page.js
// importar el componente aquí
import ContadorCaracteres from "@/components/ContadorCaracteres";

export default function Home() {
  return (
    <main>
      <h1>Perfiles de Usuarios</h1>

      {/* Usar el componente varias veces con diferentes props */}
      <ContadorCaracteres  //asi se llama al componente hecho
        limite = {10}
      />
    </main>
  );
}