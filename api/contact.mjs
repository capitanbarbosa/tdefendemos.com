const SUBJECTS = {
  consulta: "Consulta general",
  cita: "Solicitud de cita",
  servicio: "Información de servicios",
  otro: "Otro",
};

const json = (body, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });

const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return json({ error: "Método no permitido." }, 405);
    }

    if (
      !process.env.RESEND_API_KEY ||
      !process.env.CONTACT_FROM_EMAIL ||
      !process.env.CONTACT_TO_EMAIL
    ) {
      console.error("Missing contact email environment variables.");
      return json({ error: "El formulario no está configurado." }, 500);
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return json({ error: "La solicitud no es válida." }, 400);
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const subject = String(body.subject ?? "");
    const message = String(body.message ?? "").trim();
    const website = String(body.website ?? "").trim();

    // Honeypot fields are hidden from people but commonly filled by spam bots.
    if (website) {
      return json({ success: true });
    }

    if (
      name.length < 2 ||
      name.length > 100 ||
      !isValidEmail(email) ||
      email.length > 254 ||
      phone.length > 40 ||
      !SUBJECTS[subject] ||
      message.length < 10 ||
      message.length > 5000
    ) {
      return json({ error: "Revisa los datos ingresados." }, 400);
    }

    const emailText = [
      "Nuevo mensaje desde tdefendemos.com",
      "",
      `Nombre: ${name}`,
      `Correo: ${email}`,
      `Teléfono: ${phone || "No proporcionado"}`,
      `Asunto: ${SUBJECTS[subject]}`,
      "",
      "Mensaje:",
      message,
    ].join("\n");

    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL,
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `[Web] ${SUBJECTS[subject]} — ${name}`,
          text: emailText,
        }),
      });

      if (!resendResponse.ok) {
        console.error(
          "Resend contact email failed:",
          resendResponse.status,
          await resendResponse.text()
        );
        return json(
          { error: "No pudimos enviar el mensaje. Inténtalo nuevamente." },
          502
        );
      }

      return json({ success: true });
    } catch (error) {
      console.error("Contact email request failed:", error);
      return json(
        { error: "No pudimos enviar el mensaje. Inténtalo nuevamente." },
        502
      );
    }
  },
};
