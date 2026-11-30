/* Contrato de ejemplo para personalizar esta plantilla con datos de un cliente. */
window.BABY_SHOWER_CONFIG = {
  demoEnabled: false,
  base: {
    celebrant: { name: 'Nombre del bebé', age: null, showAge: false },
    copy: {
      hostVoice: 'family', openingTitle: 'Una dulce espera', invitationTitle: 'Invitación de baby shower',
      eventTitle: 'Baby shower de Nombre', invitationMessage: 'Mensaje de invitación.',
      introduction: 'Con cariño, te invitamos a celebrar la llegada de nuestro bebé.',
      messageTitle: 'Un nuevo comienzo', message: 'Texto personal de la familia.', eventDetails: '',
      countdownTitle: 'Se acerca un día especial', countdownStarted: '¡Hoy celebramos!',
      countdownOngoing: 'La celebración ya comenzó.', countdownFinished: 'Gracias por acompañarnos.',
      countdownFinishedTitle: 'Un día para recordar', celebrationTitle: 'Un encuentro lleno de cariño', celebration: [],
      agendaTitle: 'Momentos para compartir', closingTitle: 'Gracias por acompañarnos', closing: '',
      finalHighlight: '¡Te esperamos!', dressCodeTitle: 'Código de vestimenta',
      rsvpTitle: 'Confirma tu asistencia', giftsTitle: 'Un detalle para el bebé', galleryTitle: 'Pequeños detalles, mucho amor'
    },
    labels: {
      date: 'Fecha', location: 'Lugar del baby shower', openInvitation: 'Abrir invitación',
      openingHelp: 'Una dulce bienvenida te espera.', mapsOpen: 'Abrir en Google Maps',
      calendar: 'Agregar al calendario', whatsapp: 'Confirmar por WhatsApp',
      musicPlay: 'Reproducir música', musicPause: 'Pausar música'
    },
    event: {
      start: '2027-08-24T16:00:00-05:00', end: null, timezone: 'America/Guayaquil',
      weekday: 'Martes', display: '24 de agosto de 2027', shortDisplay: '24 ago 2027',
      locations: [{ label: 'Baby shower', name: 'Lugar del evento', time: '16:00', address: '' }], agenda: []
    },
    map: { latitude: null, longitude: null, zoom: 15, mapsUrl: '', addressText: '' },
    media: { hero: '', heroAlt: '', heroPosition: 'center center', gallery: [], closing: '', music: 'assets/audio/cancion.mp3', brand: 'assets/images/logoencanto.png' },
    theme: { mode: 'baby', primary: '#557896', secondary: '#D6E3E8', background: '#F8F7F3', surface: '#FFFFFF', text: '#292929', textSecondary: '#6F6B67', buttonText: '#FFFFFF', decoration: 'stars', fontHeading: 'Cormorant Garamond', fontBody: 'DM Sans', radiusStyle: 'soft' },
    sections: { message: true, event: true, countdown: true, celebration: false, agenda: false, gallery: true, dressCode: false, gifts: true, bank: false, rsvp: true, closing: true, closingImage: true },
    dressCode: { title: '', description: '', reservedColors: [] },
    gifts: { message: '', methods: [], bank: null },
    rsvp: { phone: '', deadline: '', message: '', demoMode: false }
  },
  presets: {}
};
