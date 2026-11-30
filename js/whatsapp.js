(function () {
  const link = document.getElementById('whatsappLink');
  if (!link) return;
  const babyShower = window.BABY_SHOWER || {};
  const labels = babyShower.labels || {};
  const phone = String(babyShower.rsvp?.whatsappPhone || babyShower.rsvp?.phone || '').replace(/\D/g, '');
  const demoNotice = document.getElementById('rsvpDemoNotice');
  if (babyShower.rsvp?.demoMode) {
    const message = babyShower.rsvp?.message || `Hola, confirmo mi asistencia al baby shower de ${babyShower.celebrant?.name || 'Nombre'}. Mi nombre es:`;
    link.href = '#';
    link.textContent = labels.whatsapp || 'Ver confirmación de ejemplo';
    if (demoNotice) {
      demoNotice.hidden = false;
      demoNotice.textContent = 'Vista de demostración: la confirmación se simulará y no se enviará a WhatsApp.';
    }
    link.addEventListener('click', (event) => {
      event.preventDefault();
      if (demoNotice) demoNotice.textContent = `Simulación: “${message}” · No se envió ningún mensaje.`;
    });
    return;
  }
  if (!/^\d{8,15}$/.test(phone)) {
    link.hidden = true;
    const section = link.closest('[data-section="rsvp"]');
    if (section) section.hidden = true;
    return;
  }
  const name = babyShower.celebrant?.name || 'Nombre';
  const message = babyShower.rsvp?.message || `Hola, confirmo mi asistencia al baby shower de ${name}. Mi nombre es:`;
  link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  link.textContent = labels.whatsapp || 'Confirmar por WhatsApp';
})();
