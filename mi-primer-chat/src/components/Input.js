"use client";

export default function Input({ type, placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder} //El texto gris que te indica que poner.
      value={value}
      onChange={onChange} //crea una funcion para setear el valor
      style={{ margin: '5px', padding: '8px', width: '200px' }}
    />
  );
}

// como llamar a la funcion
//<Input>
    //onClick={login} text={"iniciar sesion"}
//</Input>