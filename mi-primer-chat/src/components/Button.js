"use client";
//export default function indica que se va a usar en otra parte, si no tiene eso, no se va a poder usar.
export default function Button({ text, onClick }) {
  return (
    <button onClick={onClick} style={{ margin: '5px', padding: '8px' }}>
      {text}
    </button>
  );
}

// como llamar a la funcion
//<Button>
    //onClick={login} text={"iniciar sesion"}
//</Button>