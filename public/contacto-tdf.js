const form = document.querySelector("form[data-consulta]");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  if (button.disabled) return;
  const status = form.querySelector("[role=status]");
  button.disabled = true;
  status.textContent = "Enviando el mensaje…";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.error || "Inténtelo de nuevo.");
    form.reset();
    status.textContent = "Mensaje enviado. Nos pondremos en contacto con usted.";
    window.gtag?.("event", "conversion", {send_to: "AW-18439351966/Y86tCKWT1vQcEJ7dyNhE"});
  } catch {
    status.textContent = "No se pudo enviar el mensaje. Inténtelo de nuevo o comuníquese con la firma por WhatsApp.";
  } finally {
    button.disabled = false;
  }
});
