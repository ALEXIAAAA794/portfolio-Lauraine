// Textes de l'interface (navbar, hero, formulaire…) — IT / FR / EN
export const ui = {
  it: {
    nav: {
      links: [
        { id: 'top', label: 'Home' },
        { id: 'about', label: 'Chi sono' },
        { id: 'projets', label: 'Progetti' },
        { id: 'contact', label: 'Contatti' },
      ],
      cta: 'Contattami', menu: 'Menu', home: 'Torna all’inizio',
      toLight: 'Passa al tema chiaro', toDark: 'Passa al tema scuro', lang: 'Lingua',
    },
    hero: {
      eyebrow: 'CIAO ! HELLO ! BONJOUR !',
      btnProjects: 'Vedi i progetti', btnContact: 'Contattami',
      chips: [
        { label: 'Iniziative', value: '5' },
        { label: 'Competenza principale', value: 'Social media & video' },
      ],
    },
    about: { stats: [['2', 'Lauree'], ['3', 'Lingue'], ['5', 'Iniziative']] },
    projects: {
      title: 'Progetti', details: 'Dettagli', close: 'Chiudi', openVideo: 'Apri il video',
      openTiktok: 'Apri TikTok', photos: 'Foto e documenti',
    },
    contact: {
      title: 'Contatti',
      name: 'NOME', email: 'EMAIL', message: 'MESSAGGIO',
      namePh: 'Il tuo nome', emailPh: 'latua@email.com', messagePh: 'Raccontami il tuo progetto…',
      submit: 'Invia', sending: 'Invio in corso…',
      success: 'Grazie ! Il tuo messaggio è stato inviato. Ti rispondo presto.',
      error: 'Qualcosa non ha funzionato. Riprova oppure scrivimi direttamente via email.',
      fallback: 'L’invio diretto non è ancora configurato: si apre la tua app di posta.',
    },
  },
  fr: {
    nav: {
      links: [
        { id: 'top', label: 'Accueil' },
        { id: 'about', label: 'À propos' },
        { id: 'projets', label: 'Projets' },
        { id: 'contact', label: 'Contact' },
      ],
      cta: 'Me contacter', menu: 'Menu', home: 'Retour en haut',
      toLight: 'Passer au thème clair', toDark: 'Passer au thème sombre', lang: 'Langue',
    },
    hero: {
      eyebrow: 'CIAO ! HELLO ! BONJOUR !',
      btnProjects: 'Voir mes projets', btnContact: 'Me contacter',
      chips: [
        { label: 'Initiatives', value: '5' },
        { label: 'Spécialité principale', value: 'Réseaux sociaux & vidéo' },
      ],
    },
    about: { stats: [['2', 'Licences'], ['3', 'Langues'], ['5', 'Initiatives']] },
    projects: {
      title: 'Projets', details: 'Détails', close: 'Fermer', openVideo: 'Ouvrir la vidéo',
      openTiktok: 'Ouvrir TikTok', photos: 'Photos et documents',
    },
    contact: {
      title: 'Contact',
      name: 'NOM', email: 'E-MAIL', message: 'MESSAGE',
      namePh: 'Votre nom', emailPh: 'votre@email.com', messagePh: 'Décrivez-moi votre projet…',
      submit: 'Envoyer', sending: 'Envoi en cours…',
      success: 'Merci ! Votre message a bien été envoyé. Je vous réponds vite.',
      error: 'Un problème est survenu. Réessayez ou écrivez-moi directement par e-mail.',
      fallback: 'L’envoi direct n’est pas encore configuré : votre application de messagerie va s’ouvrir.',
    },
  },
  en: {
    nav: {
      links: [
        { id: 'top', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'projets', label: 'Projects' },
        { id: 'contact', label: 'Contact' },
      ],
      cta: 'Contact me', menu: 'Menu', home: 'Back to top',
      toLight: 'Switch to light theme', toDark: 'Switch to dark theme', lang: 'Language',
    },
    hero: {
      eyebrow: 'CIAO ! HELLO ! BONJOUR !',
      btnProjects: 'See my projects', btnContact: 'Contact me',
      chips: [
        { label: 'Initiatives', value: '5' },
        { label: 'Main specialty', value: 'Social media & video' },
      ],
    },
    about: { stats: [['2', 'Degrees'], ['3', 'Languages'], ['5', 'Initiatives']] },
    projects: {
      title: 'Projects', details: 'Details', close: 'Close', openVideo: 'Open the video',
      openTiktok: 'Open TikTok', photos: 'Photos and documents',
    },
    contact: {
      title: 'Contact',
      name: 'NAME', email: 'EMAIL', message: 'MESSAGE',
      namePh: 'Your name', emailPh: 'you@email.com', messagePh: 'Tell me about your project…',
      submit: 'Send', sending: 'Sending…',
      success: 'Thank you! Your message has been sent. I’ll get back to you soon.',
      error: 'Something went wrong. Please try again or email me directly.',
      fallback: 'Direct sending is not set up yet: your email app will open.',
    },
  },
}
