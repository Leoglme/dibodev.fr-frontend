import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 20 December 2026: WhatsApp Business Platform documentation (pricing, templates, opt-in), CNIL page on electronic communications, OVHcloud SMS prices, Twilio alphanumeric senders and the Google Calendar and Microsoft Graph calendar APIs (see `AUTOMATIC_REMINDERS_SERVICE_OFFICIAL_SOURCES`); the prices come from the automation, AI agent and maintenance offers of the site.
export const AUTOMATIC_REMINDERS_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut envoyer des rappels de rendez-vous par SMS ou WhatsApp${NBSP}?`,
    description: `Rappels de rendez-vous par SMS ou WhatsApp, branchés sur votre agenda${NBSP}: Léo Guillaume (Dibodev) les met en place dès 2${NBSP}500${NBSP}€. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Rappels automatiques de rendez-vous, d’échéances et de factures par SMS ou WhatsApp, branchés sur l’agenda ou le logiciel de l’entreprise',
  },
  breadcrumbLabel: 'Rappels par SMS ou WhatsApp',
  shareImage: {
    titleLines: ['Vos clients oublient leurs rendez-vous ?', 'Un rappel par SMS ou WhatsApp'],
    highlight: 'Un rappel par SMS ou WhatsApp',
    subtitle: 'Branché sur votre agenda : le client confirme, annule ou déplace',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Des rappels de rendez-vous par SMS ou WhatsApp branchés sur votre agenda, mis en place par Léo Guillaume, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut envoyer automatiquement ',
    titleHighlight1: 'des rappels de rendez-vous',
    titlePart2: ` par SMS ou WhatsApp à vos clients${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je mets en place des rappels automatiques de rendez-vous par SMS ou par WhatsApp, branchés sur l’agenda ou le logiciel que vous utilisez déjà (Google Agenda, Outlook, logiciel métier, tableur)${NBSP}: le rappel part la veille ou deux heures avant, votre client répond pour confirmer, annuler ou déplacer son rendez-vous, et sa réponse s’inscrit dans votre agenda quand votre logiciel le permet. Le même outil peut aussi rappeler une échéance ou une facture. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; une automatisation coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options, et les SMS ou les messages WhatsApp se paient à part, directement à l’opérateur ou à Meta.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Branché sur votre agenda actuel',
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de votre agenda et des réponses à gérer',
    intro:
      'Je ne peux pas chiffrer des rappels sans savoir où sont vos rendez-vous, ce que votre logiciel laisse lire et écrire, et ce que vos clients doivent pouvoir répondre. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.',
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me dites où sont vos rendez-vous, combien vous en avez par semaine et par où vos clients vous écrivent. Sous 48${NBSP}h, je vous dis par e-mail si votre logiciel sait déjà envoyer des rappels, s’il vaut mieux passer par SMS ou par WhatsApp, et par où commencer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Rappels automatiques sur mesure',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description:
          'Un outil qui lit vos rendez-vous, envoie le rappel par SMS ou par WhatsApp au moment choisi et inscrit la réponse du client dans votre agenda. C’est le prix de départ d’une automatisation sur ce site, pour un besoin bien délimité.',
        isHighlighted: false,
      },
      {
        title: 'Réponses écrites comprises par l’IA',
        price: `À partir de 2${NBSP}500${NBSP}€ HT`,
        description: `Quand vos clients répondent par une phrase («${NBSP}je peux venir jeudi plutôt${NBSP}?${NBSP}») plutôt que par un bouton${NBSP}: un agent IA comprend la demande, propose un autre créneau et prépare le changement, que votre équipe confirme. C’est le prix de départ affiché pour un agent IA.`,
        isHighlighted: false,
        link: { label: 'L’offre agent IA ou chatbot', to: '/agent-ia-chatbot-entreprise' },
      },
      {
        title: 'Maintenance',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Si vous le souhaitez${NBSP}: je surveille les envois, je corrige ce qui casse et j’adapte l’outil quand Meta, l’opérateur SMS ou votre logiciel change ses règles. Sinon, le code et les accès sont à vous.`,
        isHighlighted: false,
        link: { label: 'Tous les prix publics de Dibodev', to: '/tarifs' },
      },
    ],
    notes: [
      `Les envois ne sont pas compris dans ces prix${NBSP}: les SMS se paient à l’opérateur d’envoi, les messages WhatsApp à Meta, directement par vous, sur des comptes à votre nom, selon le nombre de messages. Je ne les refacture pas.`,
      `Pour vous situer${NBSP}: chez OVHcloud, un SMS de 160 caractères au plus vers un mobile de France métropolitaine coûte 0,06${NBSP}€${NBSP}HT dans un pack de 100, moins par gros volume (tarifs lus le 20${NBSP}décembre 2026). Sur WhatsApp, Meta facture les messages délivrés, à l’unité, selon leur type et le pays du destinataire.`,
      `Si votre logiciel de rendez-vous envoie déjà des rappels, je vous le dis au premier avis${NBSP}: vous n’avez pas besoin d’un développement.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de vos rappels est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Voir l’offre pour automatiser une autre tâche',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque projet',
    title: 'Ce qui ne change pas, quel que soit votre agenda',
    intro:
      'Un rappel part chez vos clients, en votre nom, sur leur téléphone. Un rappel faux ou envoyé deux fois se voit tout de suite. D’où ces précautions.',
    items: [
      {
        title: 'Rien n’est développé avant votre accord',
        description:
          'Le premier avis et la lecture de votre agenda ne coûtent rien et ne changent rien chez vous. Le travail commence quand vous avez dit oui à un prix.',
      },
      {
        title: 'Essai sur vos numéros d’abord',
        description:
          'Les rappels partent d’abord vers votre téléphone et celui de votre équipe, à partir de vrais rendez-vous. Vos clients ne reçoivent rien tant que tout ne tombe pas juste.',
      },
      {
        title: 'Un rappel, pas une publicité',
        description: `Le message dit qui vous êtes, le jour, l’heure, le lieu et comment répondre. Pas d’offre glissée dedans${NBSP}: un rappel qui fait de la promotion change de règles, pour la CNIL comme pour Meta.`,
      },
      {
        title: 'Le moins de données possible',
        description: `L’outil ne lit que ce qu’il faut pour le rappel${NBSP}: le prénom, le numéro, le jour et l’heure. Le motif du rendez-vous n’apparaît pas dans le message.`,
      },
      {
        title: 'Les comptes et le code restent à vous',
        description:
          'Le compte chez l’opérateur d’envoi, le compte WhatsApp Business et le code sont à votre nom. Vous payez les envois directement, et vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
      {
        title: 'Journal des envois et compte rendu écrit',
        description:
          'Chaque rappel, chaque réponse et chaque échec sont notés, et un envoi qui échoue vous est signalé par e-mail. Le compte rendu dit ce qui part, à quel moment, et quoi faire si un message ne passe pas.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une TPE ou une PME qui travaille sur rendez-vous (salon, cabinet, garage, auto-école, artisan, coach, centre de formation), et qui perd du temps à appeler la veille ou de l’argent avec les rendez-vous oubliés.',
    items: [
      {
        title: 'Vos rendez-vous sont dans Google Agenda ou Outlook',
        description: `Avec votre autorisation, l’outil lit l’agenda, repère les rendez-vous qui ont un numéro de téléphone et envoie le rappel la veille, deux heures avant, ou les deux. La réponse du client s’inscrit dans l’événement${NBSP}: confirmé, annulé ou à déplacer.`,
      },
      {
        title: 'Vos rendez-vous sont dans un logiciel métier',
        description: `Logiciel de planning, de cabinet ou de gestion${NBSP}: quand il laisse un autre programme lire ses rendez-vous, par une API ou par un export, les rappels se branchent dessus. Quand il ne le permet pas, je vous le dis au premier avis.`,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Vos rendez-vous sont dans un tableur',
        description:
          'Un fichier Excel en ligne ou Google Sheets peut servir de source, si ses colonnes restent les mêmes, et la réponse du client s’inscrit sur la ligne du rendez-vous. C’est souvent aussi le moment de passer à un vrai agenda en ligne.',
      },
      {
        title: 'Des échéances et des factures à rappeler',
        description: `Le même outil rappelle une échéance, un acompte à verser ou une facture à régler, à partir de votre logiciel de facturation. Le message reste un rappel${NBSP}: le montant, la date, le moyen de payer, rien d’autre.`,
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'J’utilise l’API WhatsApp Business en production depuis plusieurs années. Chez Izidoor, j’ai développé la plateforme de réservation adoptée par une trentaine de structures de sport et de loisirs, avec plusieurs milliers de réservations chaque saison et ses connexions à Mailjet et à Twilio, des services d’envoi d’e-mails et de SMS.',
        link: { label: 'La fiche projet Izidoor', to: '/project/izidoor' },
      },
      {
        title: `Pas besoin de moi${NBSP}: votre logiciel de rendez-vous le fait déjà`,
        description:
          'Beaucoup de logiciels de prise de rendez-vous en ligne envoient déjà des rappels par e-mail ou par SMS, parfois avec un supplément pour les SMS. Si c’est votre cas, je vous le dis dès le premier avis, et vous n’avez rien à me commander.',
        link: { label: 'Les tests gratuits par métier', to: '/outils' },
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: des promotions dans les rappels`,
        description:
          'Un rappel qui met en avant une offre peut être requalifié en prospection, qui demande en principe l’accord préalable de chaque particulier. Les rappels que j’écris ne parlent que du rendez-vous, de l’échéance ou de la facture.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et le déplacement`,
        description:
          'Je ne fais pas de dépannage dans l’heure et je n’interviens pas sur place. Tout se fait à distance, par e-mail d’abord, par téléphone ensuite, avec des accès créés à votre nom.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre agenda au premier rappel envoyé',
    intro:
      'Vous pouvez vous arrêter après chaque étape. Vos rendez-vous continuent comme avant pendant tout le projet.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites où sont vos rendez-vous, combien vous en avez et par où vos clients vous écrivent. Je vous réponds par e-mail${NBSP}: le réglage de votre logiciel s’il suffit, SMS ou WhatsApp, et par où commencer.`,
      },
      {
        label: 'Cadrage',
        title: 'Le message, le moment, les réponses',
        description:
          'On écrit ensemble le texte du rappel, l’heure d’envoi et ce qui se passe quand le client confirme, annule ou demande un autre créneau. Pour WhatsApp, le modèle de message est soumis à Meta, qui doit le valider avant le premier envoi.',
      },
      {
        label: 'Devis',
        title: 'Un devis par options',
        description: `SMS, WhatsApp ou les deux, rappels d’échéances en plus, réponses écrites comprises par l’IA${NBSP}: chaque ligne a son prix, et vous choisissez.`,
      },
      {
        label: 'Mise en route',
        title: 'Essai sur vos numéros, puis vos clients',
        description:
          'Les rappels partent d’abord vers vos propres numéros, sur de vrais rendez-vous. Quand tout tombe juste, ils partent vers vos clients, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut envoyer automatiquement des rappels de rendez-vous par SMS ou WhatsApp à mes clients${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, met en place des rappels automatiques de rendez-vous par SMS ou par WhatsApp, à distance, partout en France. L’outil lit vos rendez-vous dans l’agenda ou le logiciel que vous utilisez déjà (Google Agenda, Outlook, logiciel métier, tableur), envoie le rappel la veille ou quelques heures avant, et inscrit la réponse du client (confirmé, annulé, à déplacer) dans votre agenda quand votre logiciel le permet. J’utilise l’API WhatsApp Business en production depuis plusieurs années. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail${NBSP}; une automatisation coûte à partir de 2${NBSP}500${NBSP}€, sur devis par options, et les envois se paient à part, directement à l’opérateur SMS ou à Meta. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Combien coûtent des rappels de rendez-vous automatiques, envois compris${NBSP}?`,
        answer: `Il y a deux parts. L’outil d’abord${NBSP}: à partir de 2${NBSP}500${NBSP}€, payé une seule fois, sur devis par options, puis de 100 à 300${NBSP}€ par mois de maintenance si vous la voulez. Les envois ensuite, payés directement par vous sur des comptes à votre nom. Chez OVHcloud, par exemple, un SMS vers un mobile de France métropolitaine coûte 0,06${NBSP}€${NBSP}HT dans un pack de 100 (tarif lu le 20${NBSP}décembre 2026), soit 18${NBSP}€${NBSP}HT pour 300${NBSP}SMS. Sur WhatsApp, d’après la documentation de WhatsApp Business Platform (lue le 20${NBSP}décembre 2026), Meta facture les messages de l’entreprise à l’unité depuis le 1er${NBSP}juillet 2025, seulement quand ils sont délivrés, à un tarif qui dépend du type de message et du pays du destinataire${NBSP}; les messages de vos clients ne sont pas facturés.`,
      },
      {
        question: `SMS ou WhatsApp${NBSP}: lequel choisir pour des rappels${NBSP}?`,
        answer: `Le SMS arrive sur tous les téléphones, sans application à installer. WhatsApp permet des boutons «${NBSP}Je confirme${NBSP}» ou «${NBSP}J’annule${NBSP}» dans le message, mais ses règles sont plus strictes. D’après la documentation de WhatsApp Business Platform (lue le 20${NBSP}décembre 2026), l’entreprise doit avoir l’accord de la personne avant de lui écrire sur WhatsApp${NBSP}; en dehors des 24${NBSP}heures qui suivent un message ou un appel du client, elle ne peut envoyer que des modèles de messages validés à l’avance par Meta${NBSP}; et un message lié à un service, à une commande ou au compte du client reste un message «${NBSP}utilitaire${NBSP}» tant qu’il ne contient aucune promotion, sinon Meta le classe en marketing. Souvent, le plus simple est WhatsApp pour les clients qui l’ont accepté, et le SMS pour les autres.`,
      },
      {
        question: `Faut-il l’accord de mes clients pour leur envoyer un rappel par SMS${NBSP}?`,
        answer: `Pour un simple rappel, en principe non. D’après la CNIL (page «${NBSP}Communications par voie électronique aux prospects et clients${NBSP}», publiée le 10${NBSP}juin 2026, lue le 20${NBSP}décembre 2026), les communications «${NBSP}transactionnelles${NBSP}», nécessaires à la gestion ou à l’exécution d’un contrat ou d’un service demandé par la personne, ne reposent généralement pas sur un consentement préalable, contrairement à la prospection commerciale. Un rappel de rendez-vous sert à exécuter le service que votre client a lui-même demandé. En revanche, un message qui met en avant une offre peut être requalifié en prospection, qui demande en principe l’accord préalable de chaque particulier. Prévenez quand même vos clients, quand ils donnent leur numéro, qu’il servira aux rappels. Sur WhatsApp, Meta demande en plus leur accord avant tout message. Je ne suis pas juriste${NBSP}: pour un cas précis, voyez la CNIL ou un conseil.`,
      },
      {
        question: `Le client peut-il confirmer, annuler ou déplacer son rendez-vous en répondant${NBSP}?`,
        answer: `Oui, et c’est souvent ce qui fait gagner le plus de temps. Sur WhatsApp, le message peut porter des boutons de réponse rapide. Par SMS, le client répond «${NBSP}OUI${NBSP}» ou «${NBSP}NON${NBSP}» quand le message part d’un numéro qui reçoit les réponses${NBSP}; quand il s’affiche avec le nom de votre entreprise, le client ne peut pas répondre, et le SMS contient alors un lien vers une petite page pour confirmer, annuler ou choisir un autre créneau. La réponse s’inscrit dans votre agenda quand votre logiciel le permet${NBSP}: Google Agenda et Outlook le permettent, par leur API. Une réponse écrite qui sort de ces cas vous est transmise, ou comprise par un agent IA si vous l’avez choisi.`,
      },
      {
        question: `Mon logiciel de prise de rendez-vous envoie déjà des rappels${NBSP}: ai-je besoin de vous${NBSP}?`,
        answer: `Souvent, non. Beaucoup de logiciels de prise de rendez-vous en ligne envoient déjà des rappels par e-mail ou par SMS, parfois avec un supplément pour les SMS${NBSP}: regardez d’abord dans leurs réglages, ou demandez-moi au premier avis. Les tests gratuits par métier de ce site disent aussi ce que chaque logiciel inclut. Le sur mesure se justifie quand votre logiciel n’envoie rien, quand vous voulez WhatsApp et qu’il ne le propose pas, quand la réponse du client doit mettre votre agenda à jour, quand vos rendez-vous viennent de plusieurs endroits, ou pour rappeler des échéances et des factures.`,
      },
      {
        question: `Que deviennent les numéros de mes clients, et qu’est-ce qui m’appartient${NBSP}?`,
        answer: `Les numéros restent dans votre agenda ou votre logiciel. L’outil ne lit que ce qu’il faut pour le rappel (le prénom, le numéro, le jour et l’heure) et garde un journal des envois, pour retrouver un message qui n’est pas parti. Pour délivrer le message, l’opérateur SMS ou Meta reçoit le numéro et le texte. Le compte chez l’opérateur, le compte WhatsApp Business, les modèles de messages et le code sont à votre nom${NBSP}: vous pouvez changer de développeur quand vous voulez, moi compris. Si Meta, l’opérateur ou votre logiciel change ses règles, l’outil doit être adapté${NBSP}: un envoi qui échoue vous est signalé par e-mail, et la maintenance, si vous la voulez, coûte de 100 à 300${NBSP}€ par mois.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Limiter les annulations, relancer les visites d’entretien, réservation en ligne, logiciel du marché ou sur mesure, IA sur vos données${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Dites-moi où sont vos rendez-vous',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options, et rien n’est développé avant votre accord sur un prix.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Des rappels de rendez-vous automatiques${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
