import { connectDB } from "@/lib/base";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { mail, password } = body;

    const db = await connectDB();

    const [rows] = await db.execute(
      "SELECT * FROM Usuarios WHERE mail = ? AND password = ?",
      [mail, password]
    );

    await db.end();

    //esto compara lo que se envio con la info que hay en la BD, si estan bien, exito : true y eso lo usamos en el login
    if (rows.length > 0) {
      return NextResponse.json({ exito: true, usuario: rows[0] }); //usuario: rows[0] especifica que no se llene el vacio, osea que no modifica nada
    } else {
      return NextResponse.json({ exito: false });
    }
  } catch (error) {
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 });
  }
}