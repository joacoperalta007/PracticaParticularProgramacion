// 1. DIRECTIVA E IMPORTACIONES
"use client"; // se usa para decirle que va a ser utilizado en varios lugares, si o si se pone
import { useState } from 'react'; 
import Input from '@/components/Input';
import Button from '@/components/Button'; // todo esto necesitamos importarlo para darle vida a la pagina.
import styles from "../page.module.css";

// 2. DEFINICIÓN DEL COMPONENTE
export default function LoginPage() {

  // 3. ESTADOS (LA MEMORIA)
  const [mail, setMail] = useState(''); // se inicializa vacio, despues se le da un valor
  const [password, setPassword] = useState(''); // se inicializa vacio, despues se le da un valor
  const [usuarioLogueado, setUsuarioLogueado] = useState(null);  //inicializar un usuario logueado, empieza en null xq no esta logueado tdv.

  // 4. FUNCIÓN PARA ENVIAR EL FORMULARIO
  async function handleSubmit() {
    const respuesta = await fetch('/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mail, password }),  // lo que hace este mecanismo es enviar los datos (mail, password) a la BD y buscarlos ahi.
    });
    const datos = await respuesta.json();

    if (datos.exito) { //exito lo tenemos en route, si se da con exito la comparacion, nos va a traer el nombre del usuario.
      setUsuarioLogueado(datos.usuario); //aca se le carga el nombre de usuario
    } else {
      alert("Email o contraseña incorrectos");
    }
  }

  // 5. RENDERIZADO (LO QUE SE VE EN PANTALLA)
  return (
    <main className={styles.main}>
      {usuarioLogueado ? (
        // Si el login fue exitoso, mostramos la bienvenida
        <div>
          <h1>¡Bienvenido, {usuarioLogueado.nombre}!</h1>
        </div>
      ) : (
        // Si no, mostramos el formulario
        <div>
          <h1>Iniciar Sesión</h1>
          <Input
            type="email" //le va a decir al Input que si o si lo que pongan va a tener un arroba, xq es mail
            placeholder="Correo electrónico"
            value={mail}
            onChange={e => setMail(e.target.value)} //e.target.value es lo que ingresa el usuario, en este caso el Mail
          />
          <Input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)} //e.target.value es lo que ingresa el usuario, en este caso la contrasena.
          />
          <Button
            text="Ingresar"
            onClick={handleSubmit}
          />
        </div>
      )}
    </main>
  );
}