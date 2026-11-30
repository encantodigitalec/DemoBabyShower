/* Datos ficticios de las dos demos de baby shower de esta plantilla. */
window.BABY_SHOWER_CONFIG = {
  demoEnabled: true,
  base: {
    celebrant: { name: 'Mateo', age: null, showAge: false },
    labels: {
      invitationTitle: 'Invitación de baby shower', date: 'Fecha', location: 'Lugar del baby shower',
      openInvitation: 'Abrir invitación', openingHelp: 'Una dulce bienvenida te espera.',
      mapsOpen: 'Abrir en Google Maps', calendar: 'Agregar al calendario',
      whatsapp: 'Confirmar por WhatsApp', musicPlay: 'Reproducir música', musicPause: 'Pausar música'
    },
    copy: {
      hostVoice: 'family',
      openingTitle: 'Un bebé está en camino',
      invitationTitle: 'Invitación de baby shower',
      eventTitle: 'Baby shower de Mateo',
      invitationMessage: 'Con mucha alegría, te invitamos a celebrar la próxima llegada de Mateo.',
      messageTitle: 'Una dulce espera',
      message: 'Nuestra familia se prepara para recibir a Mateo. Nos hará muy felices compartir contigo este momento tan especial.',
      eventDetails: 'Acompáñanos a celebrar, compartir buenos deseos y darle una cálida bienvenida a Mateo.',
      introduction: 'Con cariño, nuestra familia te invita a celebrar la llegada de Mateo.',
      countdownTitle: 'Se acerca la bienvenida de Mateo',
      countdownStarted: '¡Hoy celebramos la llegada de Mateo!',
      countdownOngoing: 'La celebración ya comenzó. ¡Gracias por acompañarnos!',
      countdownFinished: 'Gracias por compartir este día tan especial.',
      countdownFinishedTitle: 'Un día para recordar',
      celebrationTitle: 'Un encuentro lleno de cariño',
      celebration: [
        { title: 'Buenos deseos', text: 'Compartiremos mensajes y cariño para Mateo.' },
        { title: 'Juegos', text: 'Una tarde alegre para disfrutar en familia.' },
        { title: 'Algo rico', text: 'Compartiremos bocaditos y un momento especial.' }
      ],
      agendaTitle: 'Momentos para compartir',
      closingTitle: 'Gracias por acompañarnos',
      closing: 'Gracias por ser parte de esta dulce espera y por acompañar a nuestra familia.',
      finalHighlight: '¡Te esperamos!',
      dressCodeTitle: 'Código de vestimenta',
      rsvpTitle: 'Confirma tu asistencia',
      giftsTitle: 'Un detalle para el bebé',
      galleryTitle: 'Pequeños detalles, mucho amor'
    },
    event: {
      start: '2027-06-26T15:00:00-05:00',
      end: null,
      timezone: 'America/Guayaquil',
      weekday: 'Sábado',
      display: '26 de junio de 2027',
      shortDisplay: '26 jun 2027',
      locations: [{ label: 'Baby shower', name: 'Jardín de los Sueños', time: '15:00', address: 'Guayaquil, Ecuador' }],
      agenda: [
        { time: '15:00', title: 'Bienvenida', description: 'Nos reunimos para compartir la tarde.' },
        { time: '16:00', title: 'Juegos y buenos deseos', description: 'Celebramos juntos la llegada de Mateo.' },
        { time: '17:00', title: 'Brindis y bocaditos', description: 'Compartimos algo rico en familia.' }
      ]
    },
    map: { latitude: null, longitude: null, zoom: 15, mapsUrl: '', addressText: '' },
    media: {
      hero: 'assets/images/demos/nino/hero-baby.jpg',
      heroAlt: 'Manta azul y crema, zapatitos tejidos y detalles delicados para recibir a un bebé',
      heroPosition: 'center center',
      gallery: [{ src: 'assets/images/demos/nino/gallery-baby.jpg', alt: 'Mesa de baby shower en tonos azul, crema y verde salvia con pequeños detalles para bebé' }],
      closing: 'assets/images/demos/nino/gallery-baby.jpg',
      closingAlt: 'Detalles suaves y una guirnalda de papel para celebrar la llegada de un bebé',
      music: 'assets/audio/cancion.mp3', musicVolume: 0.35, musicLoop: true, brand: 'assets/images/logoencanto.png'
    },
    theme: { mode: 'baby-boy', primary: '#557896', secondary: '#D6E3E8', background: '#F8F7F3', surface: '#FFFFFF', text: '#292929', textSecondary: '#6F6B67', buttonText: '#FFFFFF', decoration: 'stars', fontHeading: 'Cormorant Garamond', fontBody: 'DM Sans', radiusStyle: 'soft' },
    sections: { message: true, event: true, countdown: true, celebration: true, agenda: true, gallery: true, dressCode: false, gifts: true, bank: false, rsvp: true, closing: true, closingImage: true },
    dressCode: { title: '', description: '', reservedColors: [] },
    gifts: { message: 'Tu presencia es nuestro mejor regalo. Si deseas, puedes traer un pequeño detalle para Mateo.', methods: [], bank: null },
    rsvp: { phone: '', deadline: '', message: 'Hola, confirmo mi asistencia al baby shower de Mateo. Mi nombre es:', demoMode: true }
  },
  presets: {
    nino: {
      celebrant: { name: 'Mateo', age: null, showAge: false },
      copy: {
        openingTitle: 'Una dulce espera', eventTitle: 'Baby shower de Mateo',
        invitationMessage: 'Nuestra familia se llena de alegría y queremos compartir contigo la próxima llegada de Mateo.',
        messageTitle: 'Un nuevo amor está por llegar',
        message: 'Estamos contando los días para conocer a Mateo. Acompáñanos a celebrar este comienzo rodeados de las personas que queremos.',
        eventDetails: 'Será una tarde para compartir, reír y darle a Mateo una bienvenida llena de cariño.',
        introduction: 'Con mucho cariño, te invitamos a celebrar la llegada de Mateo.',
        countdownTitle: 'Cada vez falta menos para conocer a Mateo',
        celebration: [
          { title: 'Buenos deseos', text: 'Un recuerdo lleno de cariño para Mateo.' },
          { title: 'Juegos', text: 'Compartiremos una tarde alegre y especial.' },
          { title: 'Bocaditos', text: 'Algo rico para disfrutar en familia.' }
        ],
        closing: 'Gracias por acompañarnos y llenar de cariño la espera de Mateo.',
        giftsTitle: 'Un detalle para Mateo'
      },
      event: {
        start: '2027-06-26T15:00:00-05:00', weekday: 'Sábado', display: '26 de junio de 2027', shortDisplay: '26 jun 2027',
        locations: [{ label: 'Baby shower', name: 'Jardín de los Sueños', time: '15:00', address: 'Guayaquil, Ecuador' }],
        agenda: [
          { time: '15:00', title: 'Bienvenida', description: 'Nos reunimos para compartir la tarde.' },
          { time: '16:00', title: 'Juegos y buenos deseos', description: 'Celebramos la próxima llegada de Mateo.' },
          { time: '17:00', title: 'Brindis y bocaditos', description: 'Compartimos algo rico en familia.' }
        ]
      },
      theme: { mode: 'baby-boy', primary: '#557896', secondary: '#D6E3E8', background: '#F8F7F3', decoration: 'stars', fontHeading: 'Cormorant Garamond', fontBody: 'DM Sans' },
      media: {
        hero: 'assets/images/demos/nino/hero-baby.jpg', heroAlt: 'Manta azul y crema, zapatitos tejidos y detalles delicados para recibir a un bebé',
        gallery: [{ src: 'assets/images/demos/nino/gallery-baby.jpg', alt: 'Mesa de baby shower en tonos azul, crema y verde salvia con pequeños detalles para bebé' }],
        closing: 'assets/images/demos/nino/gallery-baby.jpg', closingAlt: 'Detalles suaves y una guirnalda de papel para celebrar la llegada de un bebé', music: 'assets/audio/cancion.mp3'
      },
      gifts: { message: 'Tu presencia es nuestro mejor regalo. Si deseas, puedes traer un pequeño detalle para Mateo.' },
      rsvp: { message: 'Hola, confirmo mi asistencia al baby shower de Mateo. Mi nombre es:' }
    },
    nina: {
      celebrant: { name: 'Emilia', age: null, showAge: false },
      copy: {
        openingTitle: 'Una dulce espera', eventTitle: 'Baby shower de Emilia',
        invitationMessage: 'Nuestra familia se llena de alegría y queremos compartir contigo la próxima llegada de Emilia.',
        messageTitle: 'Una nueva historia comienza',
        message: 'Estamos contando los días para conocer a Emilia. Acompáñanos a celebrar este comienzo rodeados de las personas que queremos.',
        eventDetails: 'Será una tarde para compartir, reír y darle a Emilia una bienvenida llena de cariño.',
        introduction: 'Con mucho cariño, te invitamos a celebrar la llegada de Emilia.',
        countdownTitle: 'Cada vez falta menos para conocer a Emilia',
        celebration: [
          { title: 'Buenos deseos', text: 'Un recuerdo lleno de cariño para Emilia.' },
          { title: 'Juegos', text: 'Compartiremos una tarde alegre y especial.' },
          { title: 'Bocaditos', text: 'Algo rico para disfrutar en familia.' }
        ],
        closing: 'Gracias por acompañarnos y llenar de cariño la espera de Emilia.',
        giftsTitle: 'Un detalle para Emilia'
      },
      event: {
        start: '2027-07-17T15:30:00-05:00', weekday: 'Sábado', display: '17 de julio de 2027', shortDisplay: '17 jul 2027',
        locations: [{ label: 'Baby shower', name: 'Casa de las Flores', time: '15:30', address: 'Cuenca, Ecuador' }],
        agenda: [
          { time: '15:30', title: 'Bienvenida', description: 'Nos reunimos para compartir la tarde.' },
          { time: '16:30', title: 'Juegos y buenos deseos', description: 'Celebramos la próxima llegada de Emilia.' },
          { time: '17:30', title: 'Brindis y bocaditos', description: 'Compartimos algo rico en familia.' }
        ]
      },
      theme: { mode: 'baby-girl', primary: '#A75C76', secondary: '#E8D9E4', background: '#FAF7F8', decoration: 'florals', fontHeading: 'Cormorant Garamond', fontBody: 'DM Sans' },
      media: {
        hero: 'assets/images/demos/nina/hero-baby.jpg', heroAlt: 'Manta rosa empolvado y marfil, zapatitos tejidos y detalles delicados para recibir a una bebé',
        gallery: [{ src: 'assets/images/demos/nina/gallery-baby.jpg', alt: 'Mesa de baby shower en tonos blush, lavanda y crema con detalles para bebé' }],
        closing: 'assets/images/demos/nina/gallery-baby.jpg', closingAlt: 'Flores suaves y detalles de papel para celebrar la llegada de una bebé', music: 'assets/audio/cancion.mp3'
      },
      gifts: { message: 'Tu presencia es nuestro mejor regalo. Si deseas, puedes traer un pequeño detalle para Emilia.' },
      rsvp: { message: 'Hola, confirmo mi asistencia al baby shower de Emilia. Mi nombre es:' }
    }
  }
};
