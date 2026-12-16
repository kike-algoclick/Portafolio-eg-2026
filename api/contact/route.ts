import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req:Request){
    const {name, email, message} = await req.json();

    if(!name || !email || !message){
        return Response.json({error: "Missing fields"}, {status:400})

    }

    const {error} = await resend.emails.send({
        from : "<Portafolio onboarding@resend.dev>",
        to: "enriquegarcia112808@gmail.com",
        replyTo: email,
        subject: `Nuevo mensaje de ${name}`,
        text: message
    
    });

    if (error) return Response.json({error}, {status:500});
    return Response.json({ok:true});

}