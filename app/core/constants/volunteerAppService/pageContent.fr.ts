import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 28 December 2026: HelloAsso, AssoConnect, benevol.app, BenevolOps and Qoezion pages, HelloAsso API documentation, Apple and Google Play developer fees (see `VOLUNTEER_APP_SERVICE_OFFICIAL_SOURCES`); the prices come from the mobile app, software integration and maintenance offers of the site.
export const VOLUNTEER_APP_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut créer une appli pour les bénévoles d’une association${NBSP}?`,
    description: `Léo Guillaume (Dibodev) crée l’appli de votre association${NBSP}: dès 3${NBSP}500${NBSP}€, de 5${NBSP}000 à 15${NBSP}000${NBSP}€ avec l’espace du bureau. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName:
      'Création d’une application mobile pour les bénévoles d’une association : planning des sorties, inscriptions et adhésions',
  },
  breadcrumbLabel: 'Application pour les bénévoles',
  shareImage: {
    titleLines: ['Vos bénévoles, vos sorties', 'dans une seule application'],
    highlight: 'dans une seule application',
    subtitle: 'Planning, inscriptions, liste d’attente et adhésions, sur le téléphone',
    badge: 'Premier avis gratuit sous 48 h',
    alt: 'Qui peut créer une application mobile pour les bénévoles d’une association ? Léo Guillaume réunit planning, inscriptions et adhésions, premier avis gratuit sous 48 h',
  },
  hero: {
    titlePart1: 'Qui peut créer ',
    titleHighlight1: 'une application mobile pour les bénévoles',
    titlePart2: ` de notre association${NBSP}?`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes. Je crée des applications pour les associations${NBSP}: planning des sorties, inscriptions et adhésions, sur le téléphone des bénévoles. À distance, partout en France.\n\nPremier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}: je vous dis d’abord si un outil du marché suffit. Sinon, une application mobile coûte à partir de 3${NBSP}500${NBSP}€, et de 5${NBSP}000 à 15${NBSP}000${NBSP}€ avec un espace de gestion pour le bureau.`,
    ctaText: 'Décrire notre association',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      `Un outil du marché suffit${NBSP}? Je vous le dis`,
      'Rien n’est développé sans votre accord',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Le prix dépend de vos règles et de vos outils',
    intro: `Je ne peux pas chiffrer votre application sans savoir comment vous organisez vos sorties, combien de bénévoles s’inscrivent et quels outils vous gardez. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et le bureau choisit. Pour vous situer, voici les prix déjà affichés sur ce site.`,
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous me décrivez vos sorties, vos inscriptions et vos adhésions. Sous 48${NBSP}h, je vous dis par e-mail si un outil du marché fait l’affaire, lequel regarder, ou ce qu’il faudrait développer. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Application mobile',
        price: `À partir de 3${NBSP}500${NBSP}€ HT`,
        description:
          'Une application pour vos bénévoles, sur iPhone et Android, et sur le web si vous le voulez, écrite une seule fois. C’est le prix de départ, pour des écrans et des fonctions bien délimités, par exemple le planning et l’inscription aux sorties.',
        isHighlighted: false,
        link: { label: 'L’offre application mobile', to: '/application-mobile-entreprise' },
      },
      {
        title: 'Application avec l’espace du bureau',
        price: `De 5${NBSP}000 à 15${NBSP}000${NBSP}€ HT`,
        description: `Quand il y a aussi un espace de gestion complet derrière${NBSP}: les sorties, les adhésions et leur renouvellement, les droits de chacun, un historique et des exports. Le prix dépend du nombre d’écrans et de règles, et il est fixé dans le devis.`,
        isHighlighted: false,
        link: { label: 'L’offre application sur mesure', to: '/application-metier-sur-mesure-rennes' },
      },
      {
        title: 'Complément relié à votre outil d’adhésion',
        price: `De 2${NBSP}500 à 7${NBSP}000${NBSP}€ HT`,
        description: `Quand votre outil d’adhésion fait bien son travail et qu’il manque une seule chose${NBSP}: un petit outil sur mesure relié à lui, si cet outil le permet. Il est payé une seule fois.`,
        isHighlighted: false,
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
    ],
    notes: [
      `Ensuite, si vous le souhaitez, la maintenance (hébergement, sauvegardes, mises à jour et corrections) coûte de 100 à 300${NBSP}€ par mois selon l’outil. Pensez à ce montant avant de voter le budget${NBSP}: il revient chaque année.`,
      `Pour une application publiée dans les boutiques, les frais d’Apple et de Google se paient en plus, directement à eux, sur des comptes au nom de l’association.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix de votre application est écrit dans le devis par options, avant tout développement.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Décrire notre association',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Rédiger d’abord notre cahier des charges',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Ce que fait l’application',
    title: 'Ce que vos bénévoles et votre bureau y trouvent',
    intro: `Vous choisissez ce qui est utile chez vous${NBSP}: chaque partie est une ligne du devis, et rien n’oblige à tout prendre.`,
    items: [
      {
        title: 'Le planning des sorties, sur le téléphone',
        description:
          'La date, le lieu, le responsable, les places restantes. Tout le monde lit le même planning, à jour, sans demander la dernière version du tableur.',
      },
      {
        title: 'L’inscription en un geste',
        description:
          'Le bénévole appuie sur un bouton pour s’inscrire ou se désister. Le responsable voit qui vient, sans remonter le fil de discussion du groupe.',
      },
      {
        title: 'La liste d’attente',
        description:
          'Quand la sortie est complète, les suivants s’inscrivent en attente. Si quelqu’un se désiste, la première personne de la liste est prévenue.',
      },
      {
        title: 'Les rappels avant la sortie',
        description: `Un e-mail part avant la date, avec l’heure et le lieu. Le SMS ou WhatsApp sont possibles en option${NBSP}: les envois se paient alors à l’opérateur ou à Meta, sur un compte à votre nom.`,
        link: { label: 'L’offre rappels par SMS ou WhatsApp', to: '/rappels-rendez-vous-sms-whatsapp' },
      },
      {
        title: 'Les adhésions et leur renouvellement',
        description:
          'Qui est à jour, qui doit renouveler, qui n’a pas répondu. Si vous encaissez déjà les adhésions avec un outil en ligne, on le garde, et l’application lit ses données quand il le permet.',
      },
      {
        title: 'Un écran pour le bureau, le code à vous',
        description:
          'Le bureau crée les sorties, gère les droits et exporte ses listes en Excel. Le code est rangé dans un dépôt au nom de l’association, et vous pouvez changer de développeur quand vous voulez, moi compris.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une association de sport, de nature, de nautisme, de solidarité ou de culture, qui organise des sorties ou des missions avec des bénévoles, et dont les règles ne rentrent pas dans un outil tout fait.',
    items: [
      {
        title: 'Des conditions à remplir pour chaque sortie',
        description: `Un niveau ou un brevet exigé, un encadrant pour tant de participants, un certificat encore valable. Certains outils gèrent une compétence par poste, comme BenevolOps${NBSP}: le sur-mesure se justifie quand vos conditions se combinent et qu’aucun outil essayé ne les suit.`,
      },
      {
        title: 'Des binômes ou des équipes à composer',
        description:
          'Un débutant avec un ancien, deux conducteurs par véhicule, une personne formée aux premiers secours dans chaque groupe. L’application applique votre règle, et le responsable garde la main pour changer.',
      },
      {
        title: 'Du matériel à réserver avec la sortie',
        description:
          'Bateaux, vélos, minibus, tentes ou sono. La sortie et son matériel se réservent ensemble, et le même matériel ne part pas à deux endroits le même jour.',
      },
      {
        title: 'Plusieurs antennes, un seul bureau',
        description:
          'Chaque antenne gère ses sorties et ses bénévoles, et le bureau voit l’ensemble. Une personne qui aide dans deux antennes n’a qu’un seul compte.',
      },
      {
        title: 'Trois outils que le bureau recopie à la main',
        description:
          'Le planning dans un tableur, les inscriptions dans un groupe WhatsApp, les adhésions dans un formulaire. Si chaque outil vous convient, les relier coûte moins cher que tout refaire.',
        link: { label: 'L’offre pour relier deux logiciels', to: '/relier-deux-logiciels' },
      },
      {
        title: 'Ce que j’ai déjà construit',
        description:
          'GoupixDex, mon propre logiciel pour revendre des cartes Pokémon, tourne sur le web, sur mobile et sur ordinateur. Le sujet n’a rien à voir avec le vôtre, mais la technique est la même.',
        link: { label: 'Voir mes applications mobiles', to: '/projets/categorie/application-mobile' },
      },
      {
        title: `Pas fait pour${NBSP}: un planning simple et des adhésions classiques`,
        description: `Un outil du marché suffit, et coûte bien moins cher. Pages lues le 28${NBSP}décembre 2026${NBSP}: pour les adhésions et les paiements, HelloAsso ne prend ni frais ni commission à l’association (les payeurs peuvent laisser une contribution volontaire), et AssoConnect a une formule gratuite, puis une formule Essentiel affichée à 26${NBSP}€ TTC par mois, facturée à l’année, dont le prix dépend du nombre de contacts. Pour le planning des bénévoles, benevol.app est gratuit, BenevolOps affiche 120${NBSP}€ TTC par an jusqu’à 50${NBSP}membres et 240${NBSP}€ jusqu’à 300, et Qoezion 200${NBSP}€ HT par an pour 100${NBSP}bénévoles. Essayez-les d’abord.`,
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’urgence et l’intervention sur place`,
        description: `Je travaille uniquement à distance, sans astreinte. Je réponds sous 48${NBSP}h, par e-mail d’abord, par téléphone ensuite. Si votre événement a lieu la semaine prochaine, prenez un outil tout prêt.`,
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Six étapes, de votre tableur à l’application',
    intro: 'Vous pouvez vous arrêter après chaque étape. Rien n’est développé avant votre accord sur un prix.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous me dites combien vous êtes, ce que vous organisez et quels outils vous utilisez. Je vous réponds par e-mail${NBSP}: un outil du marché, un complément ou une application, avec un ordre de prix.`,
      },
      {
        label: 'Vos règles',
        title: 'Écrites noir sur blanc',
        description:
          'Qui peut s’inscrire à quoi, dans quel ordre, avec quel matériel, et qui décide. Je vous rends la liste des règles et des écrans, et le bureau la valide avant la première ligne de code.',
      },
      {
        label: 'Devis par options',
        title: 'Chaque ligne a son prix',
        description: `Le planning et les inscriptions d’abord, les adhésions ou le matériel ensuite${NBSP}: le bureau choisit, et le prix est fixé avant de commencer.`,
      },
      {
        label: 'Construction',
        title: 'L’application, montrée à chaque étape',
        description:
          'Je construis l’outil par étapes, avec vos vraies sorties, et je vous montre chaque étape. Vous l’essayez sur vos téléphones, pas sur une présentation.',
      },
      {
        label: 'Groupe pilote',
        title: 'Une équipe d’abord, puis les autres',
        description:
          'Quelques bénévoles s’en servent pour de vraies sorties, pendant que les autres gardent leurs habitudes. Ce qui manque ou gêne est corrigé avant d’ouvrir à tout le monde.',
      },
      {
        label: 'Ouverture',
        title: 'Tous les bénévoles sur l’application',
        description: `La liste des adhérents est reprise, et le bureau reçoit un compte rendu écrit${NBSP}: comment créer une sortie, donner un accès, passer la main au bureau suivant.`,
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut créer une application mobile pour les bénévoles de notre association${NBSP}: planning des sorties, inscriptions et adhésions${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, crée des applications mobiles pour les bénévoles d’associations, à distance, partout en France${NBSP}: planning des sorties, inscription en un geste, liste d’attente, rappels, adhésions et écran pour le bureau. Une application mobile coûte à partir de 3${NBSP}500${NBSP}€, et de 5${NBSP}000 à 15${NBSP}000${NBSP}€ avec un espace de gestion complet${NBSP}; un complément relié à un logiciel que vous avez déjà, de 2${NBSP}500 à 7${NBSP}000${NBSP}€. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail, et il dit d’abord si un outil du marché suffit. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Quelle application pour organiser les bénévoles d’une association${NBSP}?`,
        answer: `Commencez par un outil du marché. D’après leurs sites, lus le 28${NBSP}décembre 2026, benevol.app est gratuit et gère les créneaux, les inscriptions depuis le téléphone, la liste d’attente et les rappels${NBSP}; BenevolOps réunit planning et adhésions, gratuit jusqu’à 10${NBSP}membres, puis 120${NBSP}€ TTC par an jusqu’à 50 et 240${NBSP}€ jusqu’à 300${NBSP}; Qoezion, tourné vers les événements, affiche 200${NBSP}€ HT par an pour 100${NBSP}bénévoles, et un devis pour sa formule Pro. Une application sur mesure se justifie quand vos règles ne rentrent dans aucun d’eux${NBSP}: conditions qui se combinent, binômes, matériel réservé avec la sortie, plusieurs antennes.`,
      },
      {
        question: `Combien coûte une application mobile pour une association${NBSP}?`,
        answer: `Chez moi, à partir de 3${NBSP}500${NBSP}€ pour une application mobile aux fonctions bien délimitées, et de 5${NBSP}000 à 15${NBSP}000${NBSP}€ avec un espace de gestion complet pour le bureau. Ensuite, si vous la voulez, la maintenance coûte de 100 à 300${NBSP}€ par mois. Un abonnement du marché coûte souvent quelques centaines d’euros par an, parfois rien${NBSP}: comparez les deux sur plusieurs années avant de décider. Le premier avis est gratuit et le prix est écrit dans un devis par options, que vous pouvez présenter au bureau ou en assemblée générale.`,
      },
      {
        question: `Peut-on garder HelloAsso ou AssoConnect pour les adhésions${NBSP}?`,
        answer: `Oui, et c’est souvent le bon choix${NBSP}: l’argent continue de passer par votre outil. HelloAsso propose une API gratuite pour les associations (documentation lue le 28${NBSP}décembre 2026)${NBSP}: avec les accès de votre association, l’application peut lire les adhésions et les paiements, et être prévenue quand il s’en passe un nouveau. Chez AssoConnect, la page des tarifs lue le même jour réserve l’API à la formule Expert, sur devis. Sans API, on passe par un export de la liste des adhérents, importé dans l’application.`,
      },
      {
        question: `Application web ou application sur l’App Store et Google Play${NBSP}?`,
        answer: `Souvent, une application web suffit. Elle s’ouvre dans le navigateur, s’installe sur l’écran d’accueil du téléphone comme une application, ne passe par aucune boutique et coûte moins cher. Une application publiée sur l’App Store et Google Play se justifie quand il faut des notifications, le travail sans réseau (en mer, en montagne) ou l’appareil photo pour scanner. Je vous dis laquelle des deux il vous faut dès le premier avis.`,
      },
      {
        question: `Une association paie-t-elle les frais d’Apple et de Google${NBSP}?`,
        answer: `Seulement si l’application est publiée dans leurs boutiques. D’après leurs pages officielles, lues le 28${NBSP}décembre 2026, le programme développeur d’Apple coûte 99 dollars américains par an (prix variable selon la région) et l’inscription à Google Play 25 dollars américains, une seule fois. Apple permet à une association officiellement reconnue de demander à être dispensée de ces frais, sous conditions${NBSP}: entre autres, ne vendre ni application payante ni contenu numérique. C’est Apple qui décide. Les comptes sont créés au nom de l’association.`,
      },
      {
        question: `Faut-il abandonner notre groupe WhatsApp${NBSP}?`,
        answer: `Non. Gardez-le pour discuter, partager des photos et proposer des idées. Seules les inscriptions en sortent, parce qu’une réponse perdue entre deux messages oblige quelqu’un à recompter. Le lien de chaque sortie se colle dans le groupe, et le bénévole s’inscrit depuis là. Pour ceux qui ne sont pas à l’aise avec leur téléphone, le responsable peut les inscrire lui-même.`,
      },
      {
        question: `Que se passe-t-il quand le bureau change${NBSP}?`,
        answer: `Rien ne part avec l’ancien bureau. Le code est dans un dépôt au nom de l’association, les comptes aussi, et les droits passent d’une personne à l’autre depuis l’écran du bureau. Le compte rendu écrit explique comment faire. Et si le nouveau bureau préfère un autre outil ou un autre développeur, il exporte ses listes et il a tout ce qu’il faut.`,
      },
      {
        question: `Où sont les données de nos adhérents${NBSP}?`,
        answer: `Sur un serveur en France ou en Europe, choisi avec vous. L’application ne demande que ce qui sert${NBSP}: pour une sortie, un nom, un moyen de joindre la personne et, s’il le faut, son niveau. Chaque bénévole voit ce qui le concerne, et seules les personnes choisies par le bureau voient la liste complète. Les données restent à l’association et s’exportent quand vous voulez.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `L’adresse e-mail de l’association, outil du marché ou sur mesure, réservation en ligne, application mobile, limites du no-code${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Décrivez-moi votre association',
    description: `Vos sorties, le nombre de bénévoles, et ce que le bureau recopie à la main. Premier avis gratuit sous 48${NBSP}h, par e-mail, puis un devis par options si un développement se justifie${NBSP}: rien n’est développé avant votre accord sur un prix.`,
    button: 'Décrire notre association',
  },
  mobileContactBar: {
    text: `Une appli pour vos bénévoles${NBSP}?`,
    buttonLabel: 'Décrire notre besoin',
  },
}
