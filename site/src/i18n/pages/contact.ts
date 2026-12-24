// contact page strings. Leaf = ['italiano', 'english'].
export const contact = {
  meta: {
    title: ['Contatti — Chinesiologa a Trento, Rovereto e Lavis | Consulenza', 'Contact — Kinesiologist in Trento, Rovereto and Lavis | Consultation'],
    description: [
      'Prenota una consulenza di 30 minuti con Letizia Mancini, chinesiologa clinica a Trento, Rovereto e Lavis. Scrivimi o scegli un orario su Calendly.',
      'Book a 30-minute consultation with Letizia Mancini, clinical kinesiologist in Trento, Rovereto and Lavis. Write to me or pick a time on Calendly.',
    ],
  },
  header: {
    badge: ['Contatti', 'Contact'],
    title: ['Contattami', 'Get in touch'],
    subtitle: [
      'Hai domande o vuoi iniziare un percorso insieme? Scrivimi o prenota una consulenza.',
      'Do you have questions, or would you like to start working together? Write to me or book a consultation.',
    ],
  },
  form: {
    title: ['Scrivimi un messaggio', 'Send me a message'],
    // The Tally form has no email/phone field (checked 2026-12-24): drop this once she adds one.
    reply_hint: [
      'Lascia nel messaggio la tua email o un numero di telefono, così posso risponderti.',
      'Please include your email address or phone number in the message, so I can reply.',
    ],
    iframe_title: ['Modulo di contatto', 'Contact form'],
    noscript_1: ['Per utilizzare il form di contatto, abilita JavaScript nel tuo browser.', 'To use the contact form, please enable JavaScript in your browser.'],
    noscript_2: ['In alternativa, scrivimi a', 'Alternatively, write to me at'],
  },
  booking: {
    title: ['Consulenza', 'Consultation'],
    text: ["Scegli il giorno e l'orario che preferisci", 'Choose the day and time that suit you best'],
  },
  info: {
    title: ['Informazioni di contatto', 'Contact information'],
    email: ['Email', 'Email'],
    by_appointment: ['su appuntamento', 'by appointment'],
    online: ['Online', 'Online'],
    online_text: ['Sessioni in videochiamata', 'Video call sessions'],
    save_contact: ['Salva il contatto in rubrica', 'Save contact to your address book'],
  },
} as const;
