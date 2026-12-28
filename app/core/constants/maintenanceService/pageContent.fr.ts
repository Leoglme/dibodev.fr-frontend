import type { DibodevUpdateServicePageContent } from '~/core/types/DibodevUpdateServicePage'
import { NBSP } from '~/core/constants/typography'

// Facts read on 6 December 2026: php.net "Supported Versions", cybermalveillance.gouv.fr guides on updates and backups (see `MAINTENANCE_SERVICE_OFFICIAL_SOURCES`).
export const MAINTENANCE_SERVICE_PAGE_FR: DibodevUpdateServicePageContent = {
  meta: {
    title: `Qui peut maintenir mon site ou mon appli, et à quel prix${NBSP}?`,
    description: `Qui assure la maintenance de votre site ou application${NBSP}? Léo Guillaume (Dibodev), à distance, de 100 à 300${NBSP}€ par mois. Premier avis gratuit sous 48${NBSP}h.`,
    serviceName: 'Maintenance mensuelle de sites internet et d’applications',
  },
  breadcrumbLabel: 'Maintenance de site ou d’application',
  shareImage: {
    titleLines: ['Qui maintient votre site ?', 'Je m’en occupe chaque mois'],
    highlight: 'Je m’en occupe chaque mois',
    subtitle: 'Mises à jour, sauvegardes, surveillance et corrections',
    badge: 'De 100 à 300 € par mois',
    alt: 'Qui maintient votre site ou votre application ? Léo Guillaume s’en occupe chaque mois, à distance, de 100 à 300 € par mois',
  },
  hero: {
    titlePart1: `Qui peut assurer la maintenance de mon site ou de mon application${NBSP}? `,
    titleHighlight1: 'Je m’en occupe chaque mois',
    titlePart2: `, de 100 à 300${NBSP}€`,
    description: `Je suis Léo Guillaume, développeur freelance près de Rennes, et je travaille à distance partout en France. Je suis votre site ou votre application dans la durée${NBSP}: chaque mois, je fais les mises à jour, je vérifie les sauvegardes, je surveille et je corrige ce qui casse. Ça commence par un premier avis gratuit sous 48${NBSP}h, par e-mail${NBSP}; ensuite la maintenance coûte de 100 à 300${NBSP}€ par mois selon ce qu’il y a à suivre, et rien n’est modifié avant votre accord sur un prix.`,
    ctaText: 'Demander un premier avis',
    secondaryCtaText: 'Voir les repères de prix',
    reassurances: [
      `Premier avis gratuit sous 48${NBSP}h`,
      'Prix mensuel écrit avant de commencer',
      'Accès et code à votre nom',
    ],
  },
  offers: {
    anchorId: 'prix',
    eyebrow: 'Repères de prix',
    title: 'Un prix par mois, selon ce qu’il y a à suivre',
    intro:
      'Un site vitrine à jour ne demande pas le même suivi qu’un outil métier utilisé tous les jours. Le premier avis est gratuit. Ensuite, vous recevez un devis par options et vous choisissez. Pour vous situer, voici les prix déjà affichés sur ce site.',
    cards: [
      {
        title: 'Premier avis',
        price: 'Gratuit',
        description: `Vous m’envoyez le lien de votre site ou de votre application. Sous 48${NBSP}h, je vous dis par e-mail ce que je vois de l’extérieur${NBSP}: avec quoi c’est fait, s’il est à jour, et ce qu’un suivi mensuel devrait couvrir. Sans engagement.`,
        isHighlighted: true,
      },
      {
        title: 'Maintenance d’un site ou d’un outil sur mesure',
        price: `De 100 à 300${NBSP}€ HT par mois`,
        description: `Hébergement, sauvegardes, mises à jour et corrections. Les évolutions plus importantes sont chiffrées à part. Le prix dépend de ce qu’il y a à suivre.`,
        isHighlighted: false,
      },
      {
        title: 'Suivi mensuel d’un site mis à jour',
        price: `100${NBSP}€ HT par mois`,
        description:
          'Mises à jour mensuelles et surveillance, après une mise à jour de PHP, de WordPress ou de Joomla. Sans engagement de durée.',
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Remise à jour avant le suivi',
        price: `190 ou 390${NBSP}€ HT`,
        priceIncludingTax: `soit 228 ou 468${NBSP}€ TTC`,
        description: `Quand le site a pris du retard, on le remet à jour une fois avant de le suivre${NBSP}: mise à jour de PHP et de WordPress, 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé. Sauvegarde hors du serveur, test sur une copie, compte rendu écrit.`,
        isHighlighted: false,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
    ],
    notes: [
      `Ce que la maintenance ne couvre pas${NBSP}: une nouvelle fonction, une évolution importante ou une refonte. Elles se chiffrent à part, par devis, avant d’être commencées.`,
      `Ce sont des repères, pas un devis${NBSP}: le prix mensuel de votre maintenance est écrit dans le devis par options, avant toute intervention.`,
      `Prix hors taxes (HT), TVA de 20${NBSP}% en plus. Intervention à distance, partout en France.`,
    ],
    ctaLabel: 'Demander un premier avis',
    highlightLabel: 'Toujours la première étape',
    toolLinkText: 'Tester d’abord mon site gratuitement',
  },
  included: {
    anchorId: 'garanties',
    eyebrow: 'Dans chaque maintenance',
    title: 'Ce qui ne change pas, quel que soit le forfait',
    intro:
      'Une maintenance, c’est du travail qu’on ne voit pas quand il est bien fait. D’où ces règles, écrites noir sur blanc.',
    items: [
      {
        title: 'Rien n’est modifié avant votre accord',
        description:
          'Le premier avis est une lecture. La maintenance commence quand vous avez dit oui à un prix mensuel et à la liste de ce qu’il couvre.',
      },
      {
        title: 'Des sauvegardes rangées ailleurs',
        description: 'Fichiers et base de données copiés ailleurs que sur le serveur du site, et vérifiés chaque mois.',
      },
      {
        title: 'Les mises à jour vérifiées',
        description:
          'Une sauvegarde avant chaque mise à jour, puis un contrôle des pages et des formulaires. Les mises à jour délicates passent d’abord sur une copie.',
      },
      {
        title: 'Les accès et le code restent à vous',
        description: `Nom de domaine, hébergement, administration, code${NBSP}: tout est à votre nom. La maintenance n’est pas obligatoire, et vous pouvez changer de développeur quand vous voulez, moi compris.`,
      },
      {
        title: 'Ce qui est hors forfait est dit avant',
        description:
          'Si une demande dépasse la maintenance, je vous le dis et je vous envoie un devis. Rien n’est facturé en plus sans votre accord.',
      },
      {
        title: 'Compte rendu écrit',
        description:
          'Ce qui a été mis à jour, ce qui a été corrigé et ce qu’il faudra surveiller, en français lisible.',
      },
    ],
  },
  audiences: {
    anchorId: 'pour-qui',
    eyebrow: 'Pour qui',
    title: 'Pour qui c’est fait, et pour qui ça ne l’est pas',
    intro:
      'Une petite entreprise, un indépendant ou une association, avec un site ou un outil qui sert tous les jours et que personne ne suit de près.',
    items: [
      {
        title: 'Un site WordPress ou Joomla que personne ne met à jour',
        description: `Le site tourne, mais personne ne fait les mises à jour. Dans l’étude que j’ai menée sur 19${NBSP}854 sites de mairies (relevé des 15 et 16 novembre 2026), 35,6${NBSP}% des 4${NBSP}887 sites qui affichent leur version de PHP sont sur une version qui ne reçoit plus de correctifs de sécurité.`,
        link: { label: 'Lire l’étude sur les sites de mairies', to: '/etude-sites-internet-mairies' },
      },
      {
        title: 'Un site qui vient d’être mis à jour',
        description: `Après une mise à jour de PHP, de WordPress ou de Joomla, le suivi mensuel à 100${NBSP}€ garde le site à jour chaque mois, pour ne pas revenir au point de départ dans deux ans.`,
        link: { label: 'L’offre mise à jour et ses prix', to: '/mise-a-jour-php-site-logiciel' },
      },
      {
        title: 'Un outil métier ou une application sur mesure',
        description: `Un logiciel de gestion, un espace client, un outil de réservation. Trois applications métier que j’ai écrites chez Kodeva entre 2020 et 2022 sont toujours en production dans des TPE et PME${NBSP}: je sais ce que demande un outil qui doit tenir des années.`,
      },
      {
        title: 'Une application utilisée par des clients',
        description:
          'De 2023 à 2025, j’ai travaillé chez Izidoor, un logiciel de réservation en ligne adopté par une trentaine de structures. Quand des clients s’en servent tous les jours, une mise à jour se prépare et se vérifie.',
      },
      {
        title: 'Votre développeur ne répond plus',
        description:
          'Si personne n’a plus les accès ni le code, il faut d’abord reprendre le site ou l’application. La maintenance vient ensuite.',
        link: { label: 'La page reprise de site ou d’application', to: '/reprise-site-internet-application' },
      },
      {
        title: `Pas fait pour${NBSP}: un site fait avec un créateur en ligne`,
        description:
          'Avec Wix, Jimdo ou un autre créateur de site en ligne, c’est l’éditeur qui fait les mises à jour techniques. Vous n’avez pas besoin de moi pour ça.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: l’astreinte de nuit et de week-end`,
        description:
          'Je ne promets pas d’intervention la nuit ni le week-end, ni de dépannage dans l’heure. Une grande plateforme qui en a besoin doit passer par une équipe qui fait de l’astreinte.',
        isOutOfScope: true,
      },
      {
        title: `Pas fait pour${NBSP}: le déplacement`,
        description:
          'Je n’interviens pas sur place. Tout se passe à distance, avec les accès, par e-mail d’abord, par téléphone ensuite.',
        isOutOfScope: true,
      },
    ],
  },
  method: {
    eyebrow: 'Déroulé',
    title: 'Quatre étapes, de votre message au suivi mensuel',
    intro: 'Vous pouvez vous arrêter après chaque étape. Votre site reste en ligne pendant tout le travail.',
    steps: [
      {
        label: 'Premier avis',
        title: `Gratuit, sous 48${NBSP}h`,
        description: `Vous m’envoyez le lien. Je regarde ce qui se voit de l’extérieur et je vous réponds par e-mail${NBSP}: avec quoi c’est fait, s’il est à jour, ce qui presse.`,
      },
      {
        label: 'État des lieux',
        title: 'Accès, sauvegarde, lecture',
        description:
          'Vous me donnez les accès, à votre nom. Je fais une sauvegarde hors du serveur, puis je regarde les versions, les extensions et ce qui risque de casser.',
      },
      {
        label: 'Remise à niveau',
        title: 'Seulement si le site a pris du retard',
        description: `Si le site est trop en retard pour être suivi tel quel, on le remet à jour une fois${NBSP}: 190 ou 390${NBSP}€ pour un site, sur devis pour un outil sur mesure.`,
      },
      {
        label: 'Chaque mois',
        title: 'Mises à jour, sauvegardes, compte rendu',
        description:
          'Le prix mensuel et ce qu’il couvre sont écrits avant de commencer. Ensuite, chaque mois, je mets à jour, je vérifie les sauvegardes, je corrige, et vous recevez un compte rendu écrit.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Avant de m’écrire',
    questions: [
      {
        question: `Qui peut assurer la maintenance de mon site internet ou de mon application${NBSP}?`,
        answer: `Léo Guillaume (Dibodev), développeur freelance près de Rennes, le fait à distance pour des entreprises de toute la France. Je suis des sites WordPress et Joomla, des sites en PHP et des applications sur mesure écrites avec Nuxt et Vue.js, TypeScript et Node.js, Python ou .NET. Chaque mois, je fais les mises à jour, je vérifie les sauvegardes, je surveille le site et je corrige ce qui casse. Le premier avis est gratuit, sous 48${NBSP}h, par e-mail.`,
      },
      {
        question: `Combien coûte la maintenance d’un site internet par mois${NBSP}?`,
        answer: `Chez Dibodev, la maintenance d’un site ou d’un outil sur mesure coûte de 100 à 300${NBSP}€ par mois, selon ce qu’il y a à suivre. Après une mise à jour de PHP, de WordPress ou de Joomla, le suivi mensuel coûte 100${NBSP}€ par mois, sans engagement de durée. Si le site doit d’abord être remis à jour, la mise à jour de PHP et de WordPress coûte 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé. Prix hors taxes (HT), TVA de 20${NBSP}% en plus.`,
      },
      {
        question: `Que comprend un forfait de maintenance, et qu’est-ce qui n’est pas compris${NBSP}?`,
        answer: `La maintenance comprend l’hébergement, les sauvegardes, les mises à jour et les corrections, avec un compte rendu écrit. Elle ne comprend pas une nouvelle fonction, une évolution importante ou une refonte${NBSP}: elles se chiffrent à part, par devis, avant d’être commencées. La liste exacte de ce que couvre votre forfait est écrite avant de commencer.`,
      },
      {
        question: `Faut-il vraiment une maintenance pour un petit site${NBSP}?`,
        answer: `Pas forcément tous les mois, mais un site qui n’est jamais mis à jour finit par tourner sur des logiciels sans correctifs. D’après php.net (page «${NBSP}Supported Versions${NBSP}», lue le 6 décembre 2026), PHP 8.2 ne reçoit plus de correctifs de sécurité après le 31 décembre 2026. Dans mon étude sur 19${NBSP}854 sites de mairies, 9,3${NBSP}% des sites qui affichent leur version de PHP sont sur PHP 8.2. Cybermalveillance.gouv.fr, le dispositif national d’assistance aux victimes, rappelle que les logiciels du quotidien ont des failles de sécurité et que les mises à jour servent à les corriger.`,
      },
      {
        question: `Mon site n’a pas été mis à jour depuis des années${NBSP}: peut-on quand même commencer une maintenance${NBSP}?`,
        answer: `Oui, mais on commence par le remettre à jour une fois. Pour un site WordPress, c’est 190${NBSP}€ pour un site vitrine et 390${NBSP}€ pour une boutique ou un site chargé, avec sauvegarde hors du serveur, test sur une copie et compte rendu écrit. Pour un outil sur mesure, le prix est sur devis. Ensuite, le suivi mensuel garde le site à jour.`,
      },
      {
        question: `Que se passe-t-il si mon site tombe en panne${NBSP}?`,
        answer: `Je regarde d’abord si la panne vient du site ou de l’hébergeur${NBSP}: l’outil gratuit «${NBSP}Votre hébergeur est-il en panne${NBSP}?${NBSP}» de ce site affiche l’état annoncé par six hébergeurs. Si c’est le site, je le répare, et la sauvegarde permet de revenir à un état qui marchait. Cybermalveillance.gouv.fr conseille d’ailleurs de garder une sauvegarde dans un autre lieu que les données d’origine et de vérifier qu’elle se restaure. Personne ne peut promettre zéro panne${NBSP}; je ne fais pas d’astreinte de nuit ni de week-end.`,
      },
      {
        question: `Peut-on arrêter la maintenance, ou changer de prestataire${NBSP}?`,
        answer: `Oui. Le suivi mensuel d’un site mis à jour est sans engagement de durée. Les accès et le code sont à votre nom, et le compte rendu écrit dit où tout se trouve${NBSP}: vous pouvez reprendre la main, ou confier le site à quelqu’un d’autre, quand vous voulez.`,
      },
      {
        question: `Mon site est fait avec Wix ou Jimdo${NBSP}: ai-je besoin d’une maintenance${NBSP}?`,
        answer: `Pour la partie technique, non${NBSP}: avec un créateur de site en ligne, c’est l’éditeur qui fait les mises à jour. Il vous reste à tenir vos textes et vos informations à jour. La maintenance que je propose concerne les sites et les applications dont vous avez le code et l’hébergement.`,
      },
      {
        question: `Travaillez-vous à distance${NBSP}?`,
        answer: `Oui, uniquement. Je suis à Saint-Erblon, près de Rennes, et je travaille avec des entreprises de toute la France. Les échanges se font par e-mail d’abord, par téléphone ensuite. Je n’interviens pas sur place${NBSP}: pour un site ou une application, tout se fait avec les accès.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour comprendre avant de décider',
    intro: `Fin de PHP 8.2, hébergeur qui arrête les anciennes versions, sauvegardes, site piraté, freelance ou agence${NBSP}: ce que j’ai écrit sur ces sujets.`,
  },
  contactCta: {
    title: 'Envoyez-moi le lien de votre site ou de votre application',
    description: `Premier avis gratuit sous 48${NBSP}h, par e-mail. Ensuite un devis par options avec le prix mensuel, et rien n’est modifié avant votre accord.`,
    button: 'Demander un premier avis',
  },
  mobileContactBar: {
    text: `Un site ou une application à suivre${NBSP}?`,
    buttonLabel: 'Demander un premier avis',
  },
}
