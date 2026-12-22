import type { PortId } from '../data/ports'
import type { VehicleType } from '../lib/validate'

export type Lang = 'en' | 'fr'

export const LANG_STORAGE_KEY = 'ameritech-lang'

export type Messages = {
  metaTitle: string
  skip: string
  brand: string
  navHow: string
  navCars: string
  navTrack: string
  langLabel: string
  langEn: string
  langFr: string
  heroEyebrow: string
  heroTitle: string
  heroTitleAccent: string
  heroTitleRest: string
  heroLead: string
  requestCar: string
  chatWhatsApp: string
  destEyebrow: string
  destTitle: string
  destLead: string
  destFrom: string
  destTo: string
  destDistance: string
  destDistanceNote: string
  destSelect: string
  originName: string
  howEyebrow: string
  howTitle: string
  howLead: string
  steps: { title: string; body: string }[]
  carsEyebrow: string
  carsTitle: string
  carsLead: string
  carsCta: string
  vehicles: Record<Exclude<VehicleType, 'van'>, { title: string; body: string; alt: string }>
  papersEyebrow: string
  papersTitle: string
  papersLead: string
  papersItems: { title: string; body: string }[]
  papersPhotoAlt: string
  shipEyebrow: string
  shipTitle: string
  shipLead: string
  roroTitle: string
  roroAlt: string
  roroPoints: string[]
  containerTitle: string
  containerAlt: string
  containerPoints: string[]
  whoEyebrow: string
  whoTitle: string
  whoLead: string
  audiences: { title: string; body: string }[]
  whoBanner: string
  whoBannerAlt: string
  requestEyebrow: string
  requestTitle: string
  requestLead: string
  formVehicle: string
  formMake: string
  formMakePh: string
  formYears: string
  formYearsPh: string
  formBudget: string
  formBudgetPh: string
  formPort: string
  formName: string
  formWhatsApp: string
  formWhatsAppPh: string
  formNotes: string
  formNotesPh: string
  formReview: string
  formHint: string
  formErrorSummary: string
  previewTitle: string
  previewLead: string
  previewLabel: string
  sendWhatsApp: string
  editRequest: string
  sendingDisabled: string
  sendingDisabledDetail: string
  vehicleTypes: Record<VehicleType, string>
  errors: {
    vehicleType: string
    makeModel: string
    years: string
    budget: string
    portId: string
    name: string
    whatsapp: string
  }
  previewGreeting: string
  previewVehicle: string
  previewYears: string
  previewBudget: string
  previewPort: string
  previewWhatsApp: string
  previewNotes: string
  trackEyebrow: string
  trackTitle: string
  trackBadge: string
  trackLead: string
  trackLabel: string
  trackButton: string
  trackUnknown: string
  trackDemoNote: string
  trackCurrent: string
  trackDone: string
  trackUpcoming: string
  timeline: { title: string; detail: string }[]
  faqEyebrow: string
  faqTitle: string
  faqs: { q: string; a: string }[]
  ctaTitle: string
  ctaLead: string
  footerLine: string
  footerPhotos: string
  ports: Record<PortId, string>
  mapLabel: string
  baltimoreMap: string
}

export const messages: Record<Lang, Messages> = {
  en: {
    metaTitle: 'AmeriTech | U.S. auction cars shipped to West Africa',
    skip: 'Skip to content',
    brand: 'AmeriTech',
    navHow: 'How it works',
    navCars: 'Cars',
    navTrack: 'Track',
    langLabel: 'Language',
    langEn: 'EN',
    langFr: 'FR',
    heroEyebrow: 'Baltimore, Maryland → West Africa',
    heroTitle: 'U.S. auction cars,',
    heroTitleAccent: 'shipped to your port',
    heroTitleRest: 'in West Africa.',
    heroLead:
      'Tell us the vehicle you need. We search auctions across the United States, wait for your approval before any bid, prepare the export paperwork, and ship from Baltimore to the West African port you choose.',
    requestCar: 'Request a car',
    chatWhatsApp: 'Chat on WhatsApp',
    destEyebrow: 'Where should it go?',
    destTitle: 'Where should the car go?',
    destLead:
      'Baltimore is the origin. Pick a destination port to see the straight-line distance across the Atlantic.',
    destFrom: 'From',
    destTo: 'To',
    destDistance: 'Straight-line distance',
    destDistanceNote:
      'This is a straight-line distance, not a shipping route or an arrival estimate. Vessel schedules vary. You get a timing estimate when you approve a car.',
    destSelect: 'Destination port',
    originName: 'Port of Baltimore, MD',
    howEyebrow: 'How it works',
    howTitle: 'You choose the car. We handle the crossing.',
    howLead:
      'Buying at a U.S. auction is difficult from overseas. AmeriTech acts as your buyer on the ground, then moves the car to Baltimore for shipment.',
    steps: [
      {
        title: 'Tell us what you want',
        body: 'Share the vehicle type, make or model, year range, budget, and destination port.',
      },
      {
        title: 'Review auction options',
        body: 'We look through U.S. auction listings and send photos, notes, and the details you need to compare cars.',
      },
      {
        title: 'Approve the car before we bid',
        body: 'Nothing is bid until you say yes to a specific car. You stay in control of the choice.',
      },
      {
        title: 'Handle title and export paperwork',
        body: 'After purchase we collect the title and prepare the export documents the shipment needs.',
      },
      {
        title: 'Ship to your port',
        body: 'The car leaves Baltimore for the West African port you selected. You receive the papers your clearing agent will ask for.',
      },
    ],
    carsEyebrow: 'Vehicles',
    carsTitle: 'Sedans, SUVs, and pickups for everyday roads.',
    carsLead:
      'Tap a card to start a request with that vehicle type. Need a van or bus? Choose it in the form.',
    carsCta: 'Request this type',
    vehicles: {
      sedan: {
        title: 'Sedans',
        body: 'Practical daily cars for families, staff transport, and city driving. Easy to live with and widely requested.',
        alt: 'Black sedan driving on a paved road',
      },
      suv: {
        title: 'SUVs',
        body: 'Higher clearance and extra space for rough roads, rainy-season travel, and larger households.',
        alt: 'White SUV parked on a dirt road',
      },
      pickup: {
        title: 'Pickups',
        body: 'Work trucks for farms, building sites, and deliveries. Strong, simple, and useful every day.',
        alt: 'Tan pickup truck parked on a dirt lot',
      },
    },
    papersEyebrow: 'Paperwork',
    papersTitle: 'You should know what arrives with the car.',
    papersLead:
      'A car crossing an ocean is a serious purchase. Before you approve a bid, and again before the vessel sails, you should be able to see where the car came from and which documents travel with it.',
    papersItems: [
      {
        title: 'Auction listing before any bid',
        body: 'You review the listing, photos, and condition notes, then approve that specific car.',
      },
      {
        title: 'Title collected after purchase',
        body: 'We gather the title and keep it with the export file for the shipment.',
      },
      {
        title: 'Export paperwork prepared in the U.S.',
        body: 'The car is prepared for export from Baltimore with the documents the shipment requires.',
      },
      {
        title: 'Clearing copies in your hands',
        body: 'You receive copies of the title, bill of lading, and export papers for your clearing agent.',
      },
    ],
    papersPhotoAlt: 'Aerial view of a busy container port',
    shipEyebrow: 'Shipping',
    shipTitle: 'Two ways across the Atlantic.',
    shipLead:
      'The right method depends on the car, whether it runs, and whether you are shipping one vehicle or several. We confirm the option with you before booking. This page does not list prices.',
    roroTitle: 'Roll-on / roll-off (RoRo)',
    roroAlt: 'Aerial view of cars parked in rows on a lot',
    roroPoints: [
      'The car is driven onto the vessel.',
      'Often used for a single running car.',
      'The vehicle travels on the ship’s car decks.',
    ],
    containerTitle: 'Container',
    containerAlt: 'Aerial view of stacked shipping containers at a port',
    containerPoints: [
      'The car travels inside a sealed steel container.',
      'Several cars can share one container.',
      'Useful when a car does not run, or when you want an enclosed shipment.',
    ],
    whoEyebrow: 'Who it is for',
    whoTitle: 'Built for three kinds of buyers.',
    whoLead:
      'Whether you are buying one car or stocking a lot, the request starts the same way: tell us the vehicle and the port.',
    audiences: [
      {
        title: 'Individual buyers in West Africa',
        body: 'You want one solid car without flying to the United States. Send the wish list and the destination port.',
      },
      {
        title: 'Dealers and importers',
        body: 'You place repeat orders and may ship several cars together. One conversation can cover the whole batch.',
      },
      {
        title: 'Families in the U.S.',
        body: 'Buying for someone back home? Arrange the car here, and we ship it to their port.',
      },
    ],
    whoBanner: 'From Lagos to Dakar, the request starts with the car and the port.',
    whoBannerAlt: 'Container ship loaded at a working port',
    requestEyebrow: 'Start here',
    requestTitle: 'Request a car.',
    requestLead:
      'Share the vehicle and the port. Review the WhatsApp message, edit anything you want, then send it yourself.',
    formVehicle: 'Vehicle type',
    formMake: 'Make and model',
    formMakePh: 'e.g. Toyota Camry',
    formYears: 'Year range',
    formYearsPh: 'e.g. 2014–2018',
    formBudget: 'Budget (USD)',
    formBudgetPh: '8000',
    formPort: 'Destination port',
    formName: 'Your name',
    formWhatsApp: 'WhatsApp number',
    formWhatsAppPh: '+233 …',
    formNotes: 'Notes',
    formNotesPh: 'Color, transmission, or anything else we should know',
    formReview: 'Review WhatsApp message',
    formHint:
      'Nothing is sent from this website. You review the message, then tap Send on WhatsApp if you want to open the chat.',
    formErrorSummary: 'Please fix the highlighted fields.',
    previewTitle: 'Your message is ready to review.',
    previewLead:
      'Edit the text if you need to. WhatsApp opens only after you tap Send on WhatsApp.',
    previewLabel: 'WhatsApp message preview',
    sendWhatsApp: 'Send on WhatsApp',
    editRequest: 'Edit request',
    sendingDisabled: 'Live WhatsApp sending is turned off.',
    sendingDisabledDetail:
      'The destination number has not been confirmed yet. You can still copy the message below. No chat will open from this page.',
    vehicleTypes: {
      sedan: 'Sedan',
      suv: 'SUV',
      pickup: 'Pickup',
      van: 'Van / bus',
    },
    errors: {
      vehicleType: 'Choose a vehicle type.',
      makeModel: 'Enter a make and model.',
      years: 'Enter a year or year range, such as 2016 or 2014–2018.',
      budget: 'Enter a budget in U.S. dollars.',
      portId: 'Choose a destination port.',
      name: 'Enter your name.',
      whatsapp: 'Enter a WhatsApp number with country code.',
    },
    previewGreeting: 'Hello AmeriTech, my name is',
    previewVehicle: 'Vehicle',
    previewYears: 'Years',
    previewBudget: 'Budget',
    previewPort: 'Port',
    previewWhatsApp: 'WhatsApp',
    previewNotes: 'Notes',
    trackEyebrow: 'Tracking demo',
    trackTitle: 'Track a sample shipment.',
    trackBadge: 'Demo',
    trackLead:
      'This timeline is a labeled sample, not a live tracking service. Try the sample ID below.',
    trackLabel: 'Tracking ID',
    trackButton: 'Show status',
    trackUnknown:
      'No sample shipment matches that ID. Try AT-2048. This page is not connected to a live tracking backend.',
    trackDemoNote:
      'Sample ID AT-2048 shows a demonstration timeline only. Statuses here are not live shipment updates.',
    trackCurrent: 'Current demo step',
    trackDone: 'Completed in this sample',
    trackUpcoming: 'Still ahead in this sample',
    timeline: [
      { title: 'Won at auction', detail: 'Sample: U.S. auction purchase' },
      { title: 'Payment confirmed', detail: 'Sample: funds recorded' },
      { title: 'Title received', detail: 'Sample: title added to the file' },
      {
        title: 'Arrived at the Port of Baltimore',
        detail: 'Sample: waiting for export loading',
      },
      { title: 'Loaded for sailing', detail: 'Sample: RoRo or container' },
      { title: 'Sailing toward', detail: 'Sample: ocean transit' },
      { title: 'Arrived at', detail: 'Sample: destination port' },
      {
        title: 'Released to the clearing agent',
        detail: 'Sample: documents handed over',
      },
    ],
    faqEyebrow: 'Questions',
    faqTitle: 'Good to know.',
    faqs: [
      {
        q: 'Which ports can I choose?',
        a: 'Lagos, Cotonou, Lomé, Tema, Abidjan, Monrovia, Freetown, Conakry, Banjul, and Dakar. If your port is not listed, say so in the request notes.',
      },
      {
        q: 'Can I see the car before you buy it?',
        a: 'Yes. We send the auction listing, photos, and condition notes. We bid only on a car you approve.',
      },
      {
        q: 'Who handles duties at my port?',
        a: 'Import duties and clearing are handled at the destination port. We send the documents your clearing agent needs.',
      },
      {
        q: 'How long does shipping take?',
        a: 'Timing depends on the auction, the paperwork, the vessel schedule, and the destination port. You get an estimate when you approve a car. The distance on this page is a straight-line figure, not an ETA.',
      },
      {
        q: 'Can I request more than one car?',
        a: 'Yes. Dealers often ask for several cars at once. Put the quantity and any mix of vehicle types in the notes.',
      },
    ],
    ctaTitle: 'Tell us the car. We will take it from Baltimore.',
    ctaLead:
      'Start a request on this page, review the WhatsApp message, and send it only when you are ready.',
    footerLine: 'AmeriTech · Baltimore, Maryland · U.S. auction cars for West Africa',
    footerPhotos:
      'Photographs from Unsplash, used under the Unsplash License. Credits: Ameer Basheer and other Unsplash photographers.',
    ports: {
      lagos: 'Lagos, Nigeria',
      cotonou: 'Cotonou, Benin',
      lome: 'Lomé, Togo',
      tema: 'Tema, Ghana',
      abidjan: 'Abidjan, Côte d’Ivoire',
      monrovia: 'Monrovia, Liberia',
      freetown: 'Freetown, Sierra Leone',
      conakry: 'Conakry, Guinea',
      banjul: 'Banjul, The Gambia',
      dakar: 'Dakar, Senegal',
    },
    mapLabel: 'Schematic map from Baltimore to West African ports',
    baltimoreMap: 'Baltimore',
  },
  fr: {
    metaTitle: 'AmeriTech | Voitures d’enchères U.S. vers l’Afrique de l’Ouest',
    skip: 'Aller au contenu',
    brand: 'AmeriTech',
    navHow: 'Comment ça marche',
    navCars: 'Voitures',
    navTrack: 'Suivi',
    langLabel: 'Langue',
    langEn: 'EN',
    langFr: 'FR',
    heroEyebrow: 'Baltimore, Maryland → Afrique de l’Ouest',
    heroTitle: 'Voitures d’enchères U.S.,',
    heroTitleAccent: 'expédiées jusqu’à votre port',
    heroTitleRest: 'en Afrique de l’Ouest.',
    heroLead:
      'Dites-nous le véhicule qu’il vous faut. Nous cherchons dans les enchères aux États-Unis, nous attendons votre accord avant toute offre, nous préparons les papiers d’export, puis nous expédions depuis Baltimore vers le port ouest-africain de votre choix.',
    requestCar: 'Demander une voiture',
    chatWhatsApp: 'Écrire sur WhatsApp',
    destEyebrow: 'Vers quel port ?',
    destTitle: 'Vers quel port envoyer la voiture ?',
    destLead:
      'Baltimore est le port de départ. Choisissez un port d’arrivée pour voir la distance à vol d’oiseau à travers l’Atlantique.',
    destFrom: 'De',
    destTo: 'Vers',
    destDistance: 'Distance à vol d’oiseau',
    destDistanceNote:
      'Il s’agit d’une distance à vol d’oiseau, pas d’un itinéraire maritime ni d’un délai d’arrivée. Les horaires des navires varient. Vous recevez une estimation de délai lorsque vous validez une voiture.',
    destSelect: 'Port de destination',
    originName: 'Port de Baltimore, MD',
    howEyebrow: 'Comment ça marche',
    howTitle: 'Vous choisissez la voiture. Nous organisons la traversée.',
    howLead:
      'Acheter aux enchères aux États-Unis est difficile depuis l’étranger. AmeriTech agit comme votre acheteur sur place, puis achemine la voiture jusqu’à Baltimore pour l’expédition.',
    steps: [
      {
        title: 'Dites-nous ce que vous voulez',
        body: 'Indiquez le type de véhicule, la marque ou le modèle, la fourchette d’années, le budget et le port de destination.',
      },
      {
        title: 'Examinez les options d’enchères',
        body: 'Nous parcourons les annonces d’enchères américaines et vous envoyons photos, notes et détails pour comparer.',
      },
      {
        title: 'Validez la voiture avant l’offre',
        body: 'Aucune offre n’est faite tant que vous n’avez pas dit oui pour une voiture précise. Le choix reste le vôtre.',
      },
      {
        title: 'Titre et papiers d’export',
        body: 'Après l’achat, nous récupérons le titre et préparons les documents d’export nécessaires à l’envoi.',
      },
      {
        title: 'Expédition vers votre port',
        body: 'La voiture quitte Baltimore vers le port ouest-africain choisi. Vous recevez les papiers demandés par votre agent de dédouanement.',
      },
    ],
    carsEyebrow: 'Véhicules',
    carsTitle: 'Berlines, SUV et pick-up pour les routes du quotidien.',
    carsLead:
      'Touchez une carte pour commencer une demande avec ce type de véhicule. Besoin d’un van ou d’un bus ? Choisissez-le dans le formulaire.',
    carsCta: 'Demander ce type',
    vehicles: {
      sedan: {
        title: 'Berlines',
        body: 'Voitures pratiques pour les familles, le transport du personnel et la ville. Simples à vivre, souvent demandées.',
        alt: 'Berline noire sur une route goudronnée',
      },
      suv: {
        title: 'SUV',
        body: 'Garde au sol plus haute et plus d’espace pour les routes difficiles, la saison des pluies et les foyers nombreux.',
        alt: 'SUV blanc garé sur une piste',
      },
      pickup: {
        title: 'Pick-up',
        body: 'Utilitaires pour les fermes, les chantiers et les livraisons. Solides, simples, utiles tous les jours.',
        alt: 'Pick-up beige garé sur un terrain en terre',
      },
    },
    papersEyebrow: 'Documents',
    papersTitle: 'Vous devez savoir ce qui accompagne la voiture.',
    papersLead:
      'Faire traverser l’océan à une voiture est un achat sérieux. Avant de valider une offre, puis avant le départ du navire, vous devez pouvoir voir d’où vient la voiture et quels documents voyagent avec elle.',
    papersItems: [
      {
        title: 'Annonce d’enchères avant toute offre',
        body: 'Vous examinez l’annonce, les photos et les notes d’état, puis vous validez cette voiture précise.',
      },
      {
        title: 'Titre récupéré après l’achat',
        body: 'Nous rassemblons le titre et le conservons avec le dossier d’export de l’envoi.',
      },
      {
        title: 'Papiers d’export préparés aux États-Unis',
        body: 'La voiture est préparée pour l’export depuis Baltimore avec les documents requis pour l’envoi.',
      },
      {
        title: 'Copies de dédouanement entre vos mains',
        body: 'Vous recevez des copies du titre, du connaissement et des papiers d’export pour votre agent de dédouanement.',
      },
    ],
    papersPhotoAlt: 'Vue aérienne d’un port à conteneurs très actif',
    shipEyebrow: 'Expédition',
    shipTitle: 'Deux façons de traverser l’Atlantique.',
    shipLead:
      'La bonne méthode dépend de la voiture, de son état de marche, et du nombre de véhicules. Nous confirmons l’option avec vous avant la réservation. Cette page n’affiche pas de prix.',
    roroTitle: 'Roulier (RoRo)',
    roroAlt: 'Vue aérienne de voitures garées en rangées',
    roroPoints: [
      'La voiture monte à bord en roulant.',
      'Souvent utilisé pour une seule voiture qui roule.',
      'Le véhicule voyage sur les ponts voitures du navire.',
    ],
    containerTitle: 'Conteneur',
    containerAlt: 'Vue aérienne de conteneurs empilés dans un port',
    containerPoints: [
      'La voiture voyage dans un conteneur en acier fermé.',
      'Plusieurs voitures peuvent partager un même conteneur.',
      'Utile si la voiture ne roule pas, ou si vous voulez un envoi fermé.',
    ],
    whoEyebrow: 'Pour qui',
    whoTitle: 'Pensé pour trois types d’acheteurs.',
    whoLead:
      'Que vous achetiez une voiture ou que vous remplissiez un parc, la demande commence de la même façon : le véhicule et le port.',
    audiences: [
      {
        title: 'Acheteurs particuliers en Afrique de l’Ouest',
        body: 'Vous voulez une bonne voiture sans prendre l’avion pour les États-Unis. Envoyez la liste et le port de destination.',
      },
      {
        title: 'Concessionnaires et importateurs',
        body: 'Vous passez des commandes régulières et pouvez grouper plusieurs voitures. Une seule conversation peut couvrir le lot.',
      },
      {
        title: 'Familles aux États-Unis',
        body: 'Vous achetez pour un proche au pays ? Organisez la voiture ici, et nous l’expédions vers son port.',
      },
    ],
    whoBanner: 'De Lagos à Dakar, la demande commence par la voiture et le port.',
    whoBannerAlt: 'Porte-conteneurs chargé dans un port en activité',
    requestEyebrow: 'Commencer',
    requestTitle: 'Demander une voiture.',
    requestLead:
      'Indiquez le véhicule et le port. Relisez le message WhatsApp, modifiez-le si besoin, puis envoyez-le vous-même.',
    formVehicle: 'Type de véhicule',
    formMake: 'Marque et modèle',
    formMakePh: 'ex. Toyota Camry',
    formYears: 'Fourchette d’années',
    formYearsPh: 'ex. 2014–2018',
    formBudget: 'Budget (USD)',
    formBudgetPh: '8000',
    formPort: 'Port de destination',
    formName: 'Votre nom',
    formWhatsApp: 'Numéro WhatsApp',
    formWhatsAppPh: '+233 …',
    formNotes: 'Notes',
    formNotesPh: 'Couleur, boîte de vitesses, ou toute autre précision',
    formReview: 'Relire le message WhatsApp',
    formHint:
      'Rien n’est envoyé depuis ce site. Vous relisez le message, puis vous touchez Envoyer sur WhatsApp si vous voulez ouvrir la conversation.',
    formErrorSummary: 'Veuillez corriger les champs signalés.',
    previewTitle: 'Votre message est prêt à être relu.',
    previewLead:
      'Modifiez le texte si besoin. WhatsApp ne s’ouvre qu’après un appui sur Envoyer sur WhatsApp.',
    previewLabel: 'Aperçu du message WhatsApp',
    sendWhatsApp: 'Envoyer sur WhatsApp',
    editRequest: 'Modifier la demande',
    sendingDisabled: 'L’envoi WhatsApp réel est désactivé.',
    sendingDisabledDetail:
      'Le numéro de destination n’a pas encore été confirmé. Vous pouvez toujours copier le message ci-dessous. Aucune conversation ne s’ouvrira depuis cette page.',
    vehicleTypes: {
      sedan: 'Berline',
      suv: 'SUV',
      pickup: 'Pick-up',
      van: 'Van / bus',
    },
    errors: {
      vehicleType: 'Choisissez un type de véhicule.',
      makeModel: 'Indiquez une marque et un modèle.',
      years: 'Indiquez une année ou une fourchette, par exemple 2016 ou 2014–2018.',
      budget: 'Indiquez un budget en dollars américains.',
      portId: 'Choisissez un port de destination.',
      name: 'Indiquez votre nom.',
      whatsapp: 'Indiquez un numéro WhatsApp avec l’indicatif du pays.',
    },
    previewGreeting: 'Bonjour AmeriTech, je m’appelle',
    previewVehicle: 'Véhicule',
    previewYears: 'Années',
    previewBudget: 'Budget',
    previewPort: 'Port',
    previewWhatsApp: 'WhatsApp',
    previewNotes: 'Notes',
    trackEyebrow: 'Démo de suivi',
    trackTitle: 'Suivre un envoi d’exemple.',
    trackBadge: 'Démo',
    trackLead:
      'Cette chronologie est un exemple clairement indiqué, pas un service de suivi en direct. Essayez l’identifiant ci-dessous.',
    trackLabel: 'Identifiant de suivi',
    trackButton: 'Voir le statut',
    trackUnknown:
      'Aucun envoi d’exemple ne correspond à cet identifiant. Essayez AT-2048. Cette page n’est pas reliée à un suivi en direct.',
    trackDemoNote:
      'L’identifiant d’exemple AT-2048 affiche uniquement une chronologie de démonstration. Les statuts ici ne sont pas des mises à jour réelles.',
    trackCurrent: 'Étape actuelle de la démo',
    trackDone: 'Terminé dans cet exemple',
    trackUpcoming: 'Encore à venir dans cet exemple',
    timeline: [
      { title: 'Remportée aux enchères', detail: 'Exemple : achat aux enchères U.S.' },
      { title: 'Paiement confirmé', detail: 'Exemple : fonds enregistrés' },
      { title: 'Titre reçu', detail: 'Exemple : titre ajouté au dossier' },
      {
        title: 'Arrivée au port de Baltimore',
        detail: 'Exemple : en attente de chargement export',
      },
      { title: 'Chargée pour le départ', detail: 'Exemple : RoRo ou conteneur' },
      { title: 'En mer vers', detail: 'Exemple : traversée océanique' },
      { title: 'Arrivée à', detail: 'Exemple : port de destination' },
      {
        title: 'Remise à l’agent de dédouanement',
        detail: 'Exemple : documents transmis',
      },
    ],
    faqEyebrow: 'Questions',
    faqTitle: 'Bon à savoir.',
    faqs: [
      {
        q: 'Quels ports puis-je choisir ?',
        a: 'Lagos, Cotonou, Lomé, Tema, Abidjan, Monrovia, Freetown, Conakry, Banjul et Dakar. Si votre port n’est pas dans la liste, indiquez-le dans les notes.',
      },
      {
        q: 'Puis-je voir la voiture avant l’achat ?',
        a: 'Oui. Nous envoyons l’annonce d’enchères, les photos et les notes d’état. Nous n’enchérissons que sur une voiture que vous validez.',
      },
      {
        q: 'Qui s’occupe des droits à mon port ?',
        a: 'Les droits d’importation et le dédouanement se font au port de destination. Nous envoyons les documents dont votre agent a besoin.',
      },
      {
        q: 'Combien de temps dure l’expédition ?',
        a: 'Le délai dépend de l’enchère, des papiers, du calendrier du navire et du port d’arrivée. Vous recevez une estimation lorsque vous validez une voiture. La distance affichée ici est à vol d’oiseau, pas une heure d’arrivée.',
      },
      {
        q: 'Puis-je demander plusieurs voitures ?',
        a: 'Oui. Les concessionnaires demandent souvent plusieurs voitures à la fois. Indiquez la quantité et les types de véhicules dans les notes.',
      },
    ],
    ctaTitle: 'Dites-nous la voiture. Nous partons de Baltimore.',
    ctaLead:
      'Commencez une demande sur cette page, relisez le message WhatsApp, et envoyez-le seulement quand vous êtes prêt.',
    footerLine:
      'AmeriTech · Baltimore, Maryland · Voitures d’enchères U.S. pour l’Afrique de l’Ouest',
    footerPhotos:
      'Photographies Unsplash, utilisées sous licence Unsplash. Crédits : Ameer Basheer et d’autres photographes Unsplash.',
    ports: {
      lagos: 'Lagos, Nigéria',
      cotonou: 'Cotonou, Bénin',
      lome: 'Lomé, Togo',
      tema: 'Tema, Ghana',
      abidjan: 'Abidjan, Côte d’Ivoire',
      monrovia: 'Monrovia, Libéria',
      freetown: 'Freetown, Sierra Leone',
      conakry: 'Conakry, Guinée',
      banjul: 'Banjul, Gambie',
      dakar: 'Dakar, Sénégal',
    },
    mapLabel: 'Carte schématique de Baltimore vers les ports d’Afrique de l’Ouest',
    baltimoreMap: 'Baltimore',
  },
}

export function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    if (stored === 'fr' || stored === 'en') return stored
  } catch {
    /* ignore private-mode storage errors */
  }
  return 'en'
}

export function storeLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    /* ignore private-mode storage errors */
  }
}
