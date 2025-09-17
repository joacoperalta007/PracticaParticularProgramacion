// src/app/page.js
import styles from "./page.module.css";
import Publicacion from '@/components/Publicacion';

export default function Home() {
  return (
    <main className={styles.main}>
      <h1>Mi Muro de Novedades</h1>

      {/* Ahora cada componente recibe sus propios datos */}
      <Publicacion autor="alumno_uno" texto="¡Aprendiendo sobre props! Es genial." />
      <Publicacion autor="profesor_gemini" texto="Recuerden que las props fluyen de arriba hacia abajo." />
      <Publicacion autor="alumno_dos" texto="¡Ahora mi publicación es diferente a las demás!" />
      <Publicacion autor="pepito" texto="a" />
    </main>
  );
}