import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Falta RESEND_API_KEY");
      return Response.json({ error: "Falta API key" }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const { name, email, message, company } = await req.json();

    if (company) return Response.json({ ok: true }); // bot

    if (!name || !email || !message) {
      return Response.json({ error: "Faltan campos" }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: "Portafolio <onboarding@resend.dev>",
      to: "enriquegarcia112808@gmail.com",
      replyTo: email,
      subject: `Nuevo mensaje de ${name}`,
      text: `De: ${name} (${email})\n\n${message}`,
    });

    if (error) {
      console.error("Error de Resend:", error);
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Error en /api/contact:", err);
    return Response.json({ error: "Error interno" }, { status: 500 });
  }
}