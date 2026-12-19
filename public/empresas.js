(() => {
  const form = document.querySelector('#consulta');
  const out = document.querySelector('#preview');
  const button = form.querySelector('button');
  const fields = form.elements;
  function status(text) {
    out.textContent = text;
    out.hidden = !text;
  }
  document.querySelectorAll('[data-plan]').forEach(link => link.addEventListener('click', () => {
    if (!button.disabled) {
      fields.plan.selectedIndex = Number(link.dataset.plan);
      status('');
    }
  }));
  form.addEventListener('input', e => {
    e.target.setCustomValidity('');
    if (!button.disabled) status('');
  });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    for (const key in data) data[key] = data[key].trim();
    for (const key of ['empresa','contacto','sector','asunto']) {
      if (data[key].length < (key === 'contacto' ? 2 : 1)) fields[key].setCustomValidity('Completa este campo con información válida.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo)) fields.correo.setCustomValidity('Revisa el correo electrónico.');
    const phone = data.telefono.replace(/[\s().-]/g,'');
    if (!/^\+?\d{7,15}$/.test(phone)) fields.telefono.setCustomValidity('Ingresa un número de WhatsApp de 7 a 15 dígitos.');
    if (!form.reportValidity()) return;
    const message = ['Solicitud de propuesta empresarial','Empresa: '+data.empresa,'Sector: '+data.sector,'Trabajadores: '+data.trabajadores,'Plan: '+data.plan,'Necesidades: '+data.asunto].join('\n');
    button.disabled = true;
    status('Enviando tu solicitud…');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch('/api/contact', {method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name:data.contacto,email:data.correo,phone,subject:'servicio',message,website:data.website})});
      if (!response.ok || !(await response.json()).success) throw Error();
      form.reset();
      status('Recibimos tu solicitud. Te contactaremos para conversar sobre las necesidades de tu empresa.');
    } catch {
      status('No pudimos confirmar el envío. Tus datos siguen en el formulario. Puedes volver a intentarlo o ');
      const link = document.createElement('a');
      link.href = document.querySelector('.ask a[href^="https://wa.me/"]').href;
      link.textContent = 'escribirnos por WhatsApp';
      out.append(link,'.');
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      out.scrollIntoView({block:'center'});
    }
  });
  button.disabled = false;
})();
