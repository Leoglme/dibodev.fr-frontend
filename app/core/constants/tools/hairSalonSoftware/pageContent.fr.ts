import type { DibodevSoftwareToolPageContent } from '~/core/types/DibodevSoftwareToolPage'
import {
  HAIR_AND_BEAUTY_RULES_SOURCE,
  HAIR_SALON_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  HAIR_SALON_PAGE_PROJECT_SLUG,
  HAIR_SALON_PAGE_RELATED_ARTICLE_SLUGS,
  HAIR_SALON_PAGE_SCREENSHOT_URL,
  HAIR_SALON_PAGE_UPDATED_AT,
} from '~/core/constants/tools/hairSalonSoftware/pageShared'
import { CASH_REGISTER_SOFTWARE_SOURCE } from '~/core/constants/tools/restaurantSoftware/pageShared'
import { SERVICE_NOTE_SOURCE } from '~/core/constants/freeTemplates/paymentReceipt/pageShared'
import { WORKING_TIME_DAILY_RECORD_SOURCE } from '~/core/constants/freeTemplates/timeClockSheet/pageShared'
import {
  WEEKLY_SCHEDULE_TEMPLATE_PDF_PATH,
  WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
  WEEKLY_SCHEDULE_TEMPLATE_XLSX_PATH,
} from '~/core/constants/freeTemplates/weeklySchedule/pageShared'
import { E_INVOICING_SOURCE } from '~/core/constants/tools/officialSources'
import { NBSP } from '~/core/constants/typography'

/** French content of the hair salon and beauty institute software page. */
export const HAIR_SALON_PAGE_CONTENT_FR: DibodevSoftwareToolPageContent = {
  meta: {
    title: `Logiciel salon de coiffure et institut${NBSP}: prix 2026`,
    description: `Booksy, Fresha, Planity, Merlin, MyHAIR${NBSP}: prix 2026 des logiciels de coiffure et d’esthétique, test gratuit en 6 questions et planning d’équipe gratuit.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Logiciel de gestion pour salon de coiffure et institut de beauté (rendez-vous en ligne, caisse, fichier clients, planning de l’équipe)',
  },
  breadcrumbLabel: 'Logiciel salon de coiffure',
  shareImage: {
    titleLines: ['Quel logiciel pour', `votre salon${NBSP}?`],
    highlight: 'salon',
    subtitle: 'Six questions et les prix 2026 des logiciels de coiffure et d’institut de beauté',
    badge: 'Test gratuit, en 2 minutes',
    icon: 'sparkles',
    alt: `Quel logiciel pour votre salon de coiffure ou votre institut de beauté${NBSP}? Test gratuit en 6 questions et prix 2026 des logiciels de rendez-vous et de caisse, sur dibodev.fr`,
  },
  hero: {
    titleBefore: 'Quel logiciel pour votre ',
    titleHighlight: 'salon de coiffure',
    titleAfter: ` ou votre institut${NBSP}?`,
    description:
      'Six questions sur votre équipe, vos salons et ce qui vous prend du temps. Coiffure, esthétique ou à domicile, le test vous dit quel logiciel choisir pour les rendez-vous en ligne, les rappels, la caisse, le fichier clients et le planning de l’équipe, et combien prévoir.',
    reassurances: ['2 minutes', 'Sans inscription ni e-mail', 'Résultat immédiat'],
    authorIntro: 'Test conçu par',
    authorBio:
      'développeur d’applications métier près de Rennes. Chez Izidoor, j’ai développé la plateforme de réservation d’une trentaine de structures de sport et de loisirs.',
    updatedAt: HAIR_SALON_PAGE_UPDATED_AT,
  },
  marketSoftware: {
    anchorId: 'logiciels',
    eyebrow: 'Prix publics 2026',
    title: 'Comparatif des logiciels de coiffure et d’esthétique, et de leurs prix',
    intro: `Les tarifs affichés par les éditeurs sur leur propre site. La plupart réunissent dans un seul abonnement les rendez-vous en ligne, les rappels, la caisse et le fichier clients. Ce qui change d’un éditeur à l’autre${NBSP}: le prix par collaborateur, les SMS, les frais de paiement et la commission sur les nouveaux clients.`,
    productColumnLabel: 'Logiciel',
    coverageColumnLabel: 'Ce qu’il gère',
    priceColumnLabel: 'Prix public',
    products: [
      {
        name: 'Booksy',
        coverage: `Un seul abonnement${NBSP}: rendez-vous en ligne 24${NBSP}h/24, rappels par SMS, 100 SMS marketing par mois, réservation par Google, listes d’attente, acomptes et conditions d’annulation contre les absences, caisse certifiée NF525${NBSP}; pas de commission sur les nouveaux clients venus de la place de marché Booksy`,
        price: `59${NBSP}€ HT par mois`,
        priceCondition: `10${NBSP}€ HT par mois par collaborateur en plus${NBSP}; paiement en ligne 1,5${NBSP}% + 0,25${NBSP}€ HT par transaction${NBSP}; sans engagement${NBSP}; 7 jours d’essai sans carte bancaire`,
      },
      {
        name: 'Fresha',
        coverage: `Rendez-vous, listes d’attente, caisse, fichier clients, formulaires, avis, vente de produits et stocks, boutique en ligne, cartes cadeaux, forfaits et abonnements, rapports${NBSP}; agenda à plusieurs colonnes dans l’offre Équipe${NBSP}; fidélité, avis Google et site en option payante`,
        price: `14,95${NBSP}€ par mois, 9,95${NBSP}€ par membre`,
        priceCondition: `Indépendant 14,95${NBSP}€ par mois (1 personne), Équipe 9,95${NBSP}€ par membre et par mois, HT${NBSP}; plus de 20 membres sur devis${NBSP}; paiement en ligne 1,29${NBSP}% + 0,15${NBSP}€${NBSP}; SMS 0,10${NBSP}€ au-delà des 20 inclus${NBSP}; sans engagement`,
      },
      {
        name: 'Treatwell Expert (ex-Wavy)',
        coverage: `Agenda par salle, fauteuil ou équipement, rappels par e-mail et SMS, acomptes, réservation depuis votre site, Google et les réseaux, listes d’attente, paiements en ligne et au salon, pourboires, newsletters${NBSP}; lien possible avec la place de marché Treatwell`,
        price: `Dès 39${NBSP}€ par mois`,
        priceCondition: `HT ou TTC non précisé${NBSP}; résiliable à tout moment${NBSP}; 14 jours d’essai sans carte bancaire`,
      },
      {
        name: 'Merlin (Ikosoft)',
        coverage: `Logiciel Merlin Pro, rendez-vous en ligne avec paiement, application sur tablette, e-carte cadeau, réservation par Google, formation et assistance${NBSP}; gestion des collaborateurs dès le pack Équipe${NBSP}; pack Excellence pour les groupes et les réseaux de plusieurs salons`,
        price: `39 à 94${NBSP}€ HT par mois`,
        priceCondition: `Essentiel 39${NBSP}€, Équipe 59${NBSP}€, Performance 81${NBSP}€, Excellence 94${NBSP}€ HT par mois${NBSP}; première installation accompagnée${NBSP}; ni engagement ni essai affichés`,
      },
      {
        name: 'MyHAIR (Fiducial)',
        coverage: `Caisse certifiée NF525, fichier clients, agenda des collaborateurs, stocks, statistiques, export comptable${NBSP}; carnet de rendez-vous, rendez-vous en ligne et fidélité (Bronze)${NBSP}; statistiques de groupe, site internet et 300 SMS inclus (Silver)`,
        price: `39 à 89${NBSP}€ HT par mois`,
        priceCondition: `39${NBSP}€, Bronze 69${NBSP}€ ou Silver 89${NBSP}€ HT par mois${NBSP}; SMS de rappel 0,06${NBSP}€ l’unité${NBSP}; 10 jours d’essai, sans engagement ni carte bancaire`,
      },
      {
        name: 'Shortcuts',
        coverage: `Logiciel tout-en-un, statistiques, SMS de confirmation et SMS marketing, réservation en ligne (Essentiel)${NBSP}; fichier client multi-sites, empreinte bancaire, pourboires (Premium)${NBSP}; e-mails automatiques, newsletters et application mobile sur mesure (Platinum)`,
        price: `Dès 79${NBSP}€ par mois`,
        priceCondition: `Essentiel dès 79${NBSP}€, Premium dès 109${NBSP}€, Platinum dès 129${NBSP}€ par mois${NBSP}; HT ou TTC non précisé${NBSP}; certaines fonctions ont un coût de mise en place ou par envoi${NBSP}; démo gratuite`,
      },
      {
        name: 'Treatwell (place de marché)',
        coverage: `Offres Starter et Advanced${NBSP}: réservation en ligne, agenda, nouveaux clients par la place de marché, caisse numérique, paiement sans contact sur téléphone, membres d’équipe illimités sans coût en plus${NBSP}; site internet dans l’offre Advanced`,
        price: `25${NBSP}% par nouveau client`,
        priceCondition: `Commission sur la première réservation d’un client apporté par Treatwell, 0${NBSP}% sur les clients fidélisés, 2${NBSP}% sur les prépaiements en ligne${NBSP}; frais mensuels cités sans montant affiché${NBSP}; prix soumis à la TVA`,
      },
      {
        name: 'Planity',
        coverage: `Page sur planity.com, agenda en ligne, 300 SMS de rappel par mois, fichier client, avance et prépaiement (Agenda)${NBSP}; caisse certifiée NF525, stocks, cartes cadeaux, export comptable (Agenda + Caisse)${NBSP}; terminal de paiement relié (+ TPE)`,
        price: 'Sur devis',
        priceCondition: `Abonnement non publié${NBSP}; sans commission sur les rendez-vous ni frais d’installation, sans engagement${NBSP}; paiement par carte avec le TPE 0,17${NBSP}€ HT + 0,59${NBSP}%`,
      },
    ],
    calloutEmphasizedIntro: `Avant de signer${NBSP}:`,
    calloutText:
      'faites passer une vraie semaine au logiciel. Des rendez-vous pris en ligne la nuit, un rappel par SMS, une cliente qui ne vient pas et son acompte, une couleur notée dans sa fiche, la caisse du soir avec les produits vendus, et à la fin le chiffre de chaque collaborateur, sans rien recopier. Comptez aussi ce que vous coûtent les SMS, les paiements et les collaborateurs en plus.',
    calloutFootnote: 'Tarifs relevés le 13 décembre 2026 sur les pages tarifs des éditeurs. Liste non exhaustive.',
  },
  rules: {
    anchorId: 'reglementation',
    eyebrow: 'Le point en 2026',
    title: `Caisse, prix affichés, diplôme, note, heures${NBSP}: ce que votre logiciel de salon doit suivre en 2026`,
    intro: `Caisse sécurisée, affichage des prix, qualification, note remise au client, heures de l’équipe, facture électronique${NBSP}: dans un salon de coiffure ou un institut, les règles passent par la caisse, la carte des prix et le planning. Un bon logiciel les tient pour vous.`,
    facts: [
      {
        contextLabel: 'Article 286 du CGI',
        title: 'Une caisse sécurisée, certifiée ou attestée par l’éditeur',
        text: `Assujetti à la TVA, si vous enregistrez les paiements de vos clients dans un logiciel ou un système de caisse, il respecte quatre conditions${NBSP}: inaltérabilité, sécurisation, conservation et archivage des données. Vous le prouvez par le certificat d’un organisme accrédité ou par l’attestation individuelle de l’éditeur${NBSP}: la loi de finances pour 2026 a rétabli cette attestation, dont la fin était prévue au 31 août 2026. La franchise en base de TVA n’est pas concernée.`,
        sourceName: CASH_REGISTER_SOFTWARE_SOURCE.name,
        sourceUrl: CASH_REGISTER_SOFTWARE_SOURCE.url,
      },
      {
        contextLabel: 'Arrêtés du 27 mars et du 3 décembre 1987',
        title: 'Les prix affichés dehors et dedans',
        text: `Au salon de coiffure, les prix sont visibles à l’extérieur comme à l’intérieur${NBSP}: 10 prix pour un salon non mixte, 20 pour un salon mixte, si vous faites autant de prestations, et au moins deux prestations détaillées pour justifier le prix. Les produits vendus ont aussi leur prix affiché. À l’institut de beauté, un document unique liste les prestations et le prix de chacune, lisible de l’endroit où vous recevez la clientèle, et une partie des prix se lit de l’extérieur.`,
        sourceName: HAIR_AND_BEAUTY_RULES_SOURCE.name,
        sourceUrl: HAIR_AND_BEAUTY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Code de l’artisanat, article L121-1',
        title: 'Un salon sous le contrôle d’une personne qualifiée',
        text: `Un salon de coiffure travaille sous le contrôle effectif et permanent d’une personne titulaire d’un BP ou d’un BM, ou à défaut de 3 ans de pratique professionnelle. Le patron peut exercer sans BP si une personne présente au salon l’a. À domicile, la personne qui coiffe a au moins le CAP de coiffure, ou à défaut 3 ans de pratique professionnelle. En esthétique, il faut un CAP ou un diplôme équivalent (article R121-2).`,
        sourceName: HAIR_AND_BEAUTY_RULES_SOURCE.name,
        sourceUrl: HAIR_AND_BEAUTY_RULES_SOURCE.url,
      },
      {
        contextLabel: 'Arrêté du 3 octobre 1983',
        title: `Une note dès 25${NBSP}€ TTC`,
        text: `Pour toute prestation de 25${NBSP}€ TTC ou plus, vous remettez une note au client avant le paiement. Elle est faite en double, et vous gardez votre exemplaire deux ans. En dessous de 25${NBSP}€, la note est due si le client la demande.`,
        sourceName: SERVICE_NOTE_SOURCE.name,
        sourceUrl: SERVICE_NOTE_SOURCE.url,
      },
      {
        contextLabel: 'Code du travail, article D3171-8',
        title: 'Les heures de chaque salarié, comptées chaque jour',
        text: `Quand vos salariés ne travaillent pas tous selon le même horaire collectif affiché, vous enregistrez chaque jour, par tout moyen, leurs heures de début et de fin (ou le nombre d’heures faites), et vous en faites le total chaque semaine. Ces documents restent un an à la disposition de l’inspection du travail (article D3171-16).`,
        sourceName: WORKING_TIME_DAILY_RECORD_SOURCE.name,
        sourceUrl: WORKING_TIME_DAILY_RECORD_SOURCE.url,
      },
      {
        contextLabel: '1er septembre 2027',
        title: 'La facture électronique',
        text: `Toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026${NBSP}; les PME et les micro-entreprises devront les émettre à partir du 1er septembre 2027.`,
        sourceName: E_INVOICING_SOURCE.name,
        sourceUrl: E_INVOICING_SOURCE.url,
      },
    ],
    calloutEmphasizedIntro: `Ce que l’outil sur mesure ne remplace pas${NBSP}:`,
    calloutText: `votre caisse sécurisée, ni votre logiciel de paie, ni votre comptabilité. L’outil lit leurs chiffres (par export ou par l’API, quand l’éditeur le permet) et les réunit${NBSP}; il n’encaisse rien et ne fait pas les bulletins de paie.`,
  },
  freeTemplate: {
    anchorId: 'modele',
    eyebrow: 'Modèle gratuit',
    title: 'Un planning de la semaine pour l’équipe du salon',
    description: `Qui travaille quel jour, de quelle heure à quelle heure, et combien d’heures cela fait face au contrat de chacun. En PDF à imprimer et à afficher, ou en Excel, qui calcule les heures et signale une journée trop longue ou un repos trop court. Ce modèle n’est pas propre à la coiffure${NBSP}: il sert à toute équipe qui tourne sur plusieurs horaires.`,
    items: [
      `Planning de l’équipe du lundi au dimanche${NBSP}: nom, poste, durée prévue au contrat, deux périodes par jour pour une journée coupée`,
      'Semainier d’une personne, heure par heure, à remettre à chaque collaborateur',
      `Dans l’Excel${NBSP}: heures du jour et de la semaine calculées, écart au contrat, journée la plus longue et repos le plus court`,
    ],
    downloads: [
      {
        label: 'Télécharger le modèle PDF',
        href: WEEKLY_SCHEDULE_TEMPLATE_PDF_PATH,
        format: 'PDF, 2 pages, à imprimer',
      },
      {
        label: 'Télécharger la version Excel',
        href: WEEKLY_SCHEDULE_TEMPLATE_XLSX_PATH,
        format: 'Excel, 3 feuilles, heures calculées',
      },
    ],
    footnote:
      'Modèle libre d’utilisation, à adapter à votre salon et à votre convention collective. Il ne remplace pas l’avis d’un juriste.',
    pageLinkLabel: 'Voir la page du modèle',
    pageLinkRouteName: WEEKLY_SCHEDULE_TEMPLATE_ROUTE_NAME,
  },
  comparison: {
    eyebrow: 'Les trois options',
    title: `Logiciel du marché, complément ou sur mesure${NBSP}?`,
    intro: `Chacune a sa place. Le test vous oriente${NBSP}; ce tableau montre ce que vous gagnez et ce que vous acceptez avec chacune.`,
    criterionLabel: 'Critère',
    columns: ['Logiciel du marché', 'Logiciel du marché + complément', 'Outil sur mesure'],
    rows: [
      {
        label: 'Prix',
        cells: [
          {
            state: 'yes',
            text: `14,95 à 129${NBSP}€ par mois selon l’éditeur et l’offre, plus parfois un prix par collaborateur, les SMS ou une commission`,
          },
          { state: 'partial', text: `Votre abonnement, plus 2${NBSP}500 à 7${NBSP}000${NBSP}€ une seule fois` },
          {
            state: 'partial',
            text: `5${NBSP}000 à 15${NBSP}000${NBSP}€ une seule fois, plus 100 à 300${NBSP}€ par mois de maintenance`,
          },
        ],
      },
      {
        label: 'Rendez-vous en ligne, rappels, caisse',
        cells: [
          { state: 'yes', text: 'Dans le logiciel, prêts le premier jour' },
          { state: 'yes', text: 'Restent dans votre logiciel actuel' },
          { state: 'partial', text: 'La caisse sécurisée reste celle d’un éditeur, l’outil s’y relie' },
        ],
      },
      {
        label: `Une vue d’ensemble${NBSP}: chiffre de chaque collaborateur, produits vendus, clients qui ne reviennent pas`,
        cells: [
          { state: 'partial', text: 'Dans les statistiques prévues par l’éditeur, à recopier sinon' },
          { state: 'yes', text: 'Le complément lit votre logiciel et sort les chiffres qui manquent' },
          { state: 'yes', text: 'Un seul outil, salon par salon' },
        ],
      },
      {
        label: `Vos règles${NBSP}: commissions maison, forfaits et cures, plusieurs salons`,
        cells: [
          { state: 'partial', text: 'Dans la limite des réglages prévus par l’éditeur' },
          { state: 'yes', text: 'Sur les points ajoutés par le complément' },
          { state: 'yes', text: 'Conçu autour de votre organisation' },
        ],
      },
      {
        label: 'Mise en route',
        cells: [
          { state: 'yes', text: 'Quelques jours' },
          { state: 'partial', text: '2 à 6 semaines' },
          { state: 'partial', text: '5 à 20 semaines, par étapes' },
        ],
      },
      {
        label: 'Vos données',
        cells: [
          { state: 'partial', text: 'Chez l’éditeur, export selon le logiciel' },
          { state: 'partial', text: 'Réparties entre votre logiciel et le complément' },
          { state: 'yes', text: 'À vous, code compris' },
        ],
      },
    ],
    rowsShownOnSmallScreens: HAIR_SALON_PAGE_COMPARISON_ROWS_ON_SMALL_SCREENS,
  },
  project: {
    slug: HAIR_SALON_PAGE_PROJECT_SLUG,
    screenshotUrl: HAIR_SALON_PAGE_SCREENSHOT_URL,
    showBrowserFrame: false,
    eyebrow: 'Déjà réalisé',
    title: 'Une plateforme de réservation en ligne, déjà en production',
    description: `En alternance chez Izidoor, de janvier 2023 à juillet 2025, j’ai développé comme ingénieur full-stack la plateforme de réservation d’une trentaine de structures de sport et de loisirs. Leurs clients réservent et paient dans un module intégré au site de chaque structure${NBSP}; l’équipe gère réservations, plannings, paiements et caisse dans le back-office. Ce n’est pas un logiciel de coiffure. Mais des créneaux, un planning par personne, des acomptes et une caisse${NBSP}: c’est le cœur d’un agenda de salon, et plusieurs milliers de réservations y passent chaque saison.`,
    highlights: [
      'Créneaux calculés par un moteur de disponibilités multicritère',
      'Planning par moniteur et tarification dynamique',
      'Acomptes et remboursements par Stripe, caisse dans le back-office',
    ],
    linkLabel: 'Voir le projet Izidoor',
    imageAlt: `Planning Izidoor sur ordinateur et sur téléphone${NBSP}: créneaux réservés par moniteur et par jour`,
    browserBarCaption: 'Izidoor · planning des réservations',
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Logiciel de salon de coiffure et d’institut${NBSP}: vos questions`,
    questions: [
      {
        question: `Combien coûte un logiciel pour salon de coiffure${NBSP}?`,
        answer: `De 14,95 à 129${NBSP}€ par mois chez les éditeurs qui publient leurs prix. Fresha coûte 14,95${NBSP}€ HT par mois pour une personne, puis 9,95${NBSP}€ HT par membre et par mois. Booksy coûte 59${NBSP}€ HT par mois, plus 10${NBSP}€ HT par collaborateur en plus. Merlin (Ikosoft) coûte 39 à 94${NBSP}€ HT par mois, MyHAIR 39 à 89${NBSP}€ HT, Treatwell Expert démarre à 39${NBSP}€ et Shortcuts à 79${NBSP}€ par mois. Planity est sur devis (tarifs relevés le 13 décembre 2026). Ajoutez les SMS, les frais de paiement et, sur une place de marché, la commission sur les nouveaux clients.`,
      },
      {
        question: `Quel logiciel de caisse pour un coiffeur${NBSP}?`,
        answer: `Prenez un logiciel qui réunit la caisse et l’agenda, pour encaisser le rendez-vous sans le ressaisir. Booksy, MyHAIR et Planity (offre Agenda + Caisse) écrivent que leur caisse est certifiée NF525. Chez Fresha, la caisse est dans l’abonnement, le terminal de paiement est en option. Dans tous les cas, demandez le certificat ou l’attestation de l’éditeur, et vérifiez que la clôture du jour s’exporte vers votre comptable.`,
      },
      {
        question: `Existe-t-il un logiciel gratuit pour salon de coiffure${NBSP}?`,
        answer: `Pas parmi les éditeurs relevés ici, mais plusieurs s’essaient sans payer${NBSP}: 7 jours chez Booksy et chez Fresha (pour les équipes), 10 jours chez MyHAIR, 14 jours chez Treatwell Expert, sans carte bancaire. Le moins cher est Fresha, à 14,95${NBSP}€ HT par mois pour une personne. Pour le planning de l’équipe, le modèle gratuit de cette page (planning de la semaine, en PDF et en Excel) suffit pour démarrer.`,
      },
      {
        question: `Mon logiciel de caisse doit-il être certifié${NBSP}?`,
        answer: `Si vous êtes assujetti à la TVA et que vous encaissez des particuliers avec un logiciel ou un système de caisse, oui${NBSP}: il doit garantir l’inaltérabilité, la sécurisation, la conservation et l’archivage des données (article 286 du CGI). Vous le prouvez par un certificat d’organisme accrédité ou par l’attestation individuelle de l’éditeur, que la loi de finances pour 2026 a rétablie. Le ministère de l’Économie cite une amende de 7${NBSP}500${NBSP}€ par unité concernée (article 1770 duodecies du CGI). En franchise en base de TVA, vous n’êtes pas concerné.`,
      },
      {
        question: `Logiciel de réservation pour salon${NBSP}: avec ou sans commission${NBSP}?`,
        answer: `Booksy écrit ne prendre aucune commission sur les nouveaux clients qui vous trouvent en ligne, et Planity aucune commission sur vos rendez-vous. Treatwell, sur sa place de marché, prend 25${NBSP}% sur la première réservation de chaque nouveau client qu’il vous apporte, 0${NBSP}% sur les clients fidélisés et 2${NBSP}% sur les prépaiements en ligne. Comptez ce que vous coûtent vos nouveaux clients du mois avec chaque formule avant de choisir.`,
      },
      {
        question: `Comment limiter les rendez-vous non honorés${NBSP}?`,
        answer: `Avec des rappels automatiques et un acompte au moment de la réservation. Booksy propose des acomptes et des conditions d’annulation, Treatwell Expert des acomptes, Planity l’avance et le prépaiement dès l’offre Agenda, Shortcuts l’empreinte bancaire dans l’offre Premium. Les listes d’attente (Booksy, Fresha, Treatwell Expert) aident à remplir le créneau libéré. Écrivez vos conditions d’annulation et montrez-les au client avant qu’il réserve.`,
      },
      {
        question: `Quels prix afficher dans un salon de coiffure ou un institut${NBSP}?`,
        answer: `Au salon de coiffure, les prix sont visibles dehors et dedans${NBSP}: 10 prix pour un salon non mixte, 20 pour un salon mixte, si vous faites autant de prestations, dont au moins deux détaillées. Le prix des produits vendus est affiché aussi, et chez le barbier, les prix sont toutes taxes comprises. À l’institut de beauté, un document unique liste chaque prestation et son prix, lisible là où vous recevez la clientèle (DGCCRF, fiche du 20 novembre 2026).`,
      },
      {
        question: `Faut-il un BP pour ouvrir un salon de coiffure${NBSP}?`,
        answer: `Le salon travaille sous le contrôle effectif et permanent d’une personne titulaire d’un BP ou d’un BM, ou à défaut de 3 ans de pratique professionnelle. Vous pouvez donc ouvrir sans BP si une personne présente au salon l’a. Pour coiffer à domicile, la personne qui coiffe a au moins le CAP de coiffure, ou à défaut 3 ans de pratique professionnelle. En esthétique, un CAP ou un diplôme équivalent suffit (DGCCRF).`,
      },
      {
        question: `Faut-il remettre une note au client${NBSP}?`,
        answer: `Oui, pour toute prestation de 25${NBSP}€ TTC ou plus${NBSP}: la note est remise avant le paiement, faite en double, et vous gardez votre exemplaire deux ans (arrêté du 3 octobre 1983). En dessous de 25${NBSP}€, vous la remettez si le client la demande. Un logiciel de caisse sort cette note tout seul, avec le détail des prestations.`,
      },
      {
        question: `Kiute, Flexy, Wavy${NBSP}: que sont devenus ces logiciels${NBSP}?`,
        answer: `Le 13 décembre 2026, les adresses kiute.com et flexybeauty.com renvoient vers le site de Booksy. Wavy est devenu Treatwell Expert, anciennement Salonized by Treatwell${NBSP}: c’est écrit sur la page de Treatwell, et wavy.co y renvoie. Si vous utilisez encore l’un d’eux, demandez à l’éditeur où vont vos données et comment les exporter.`,
      },
      {
        question: `Peut-on reprendre les données de mon logiciel actuel${NBSP}?`,
        answer: `Si votre logiciel exporte vos fiches clients, l’historique des rendez-vous, vos prestations et vos produits en Excel ou en CSV, je les reprends dans le nouvel outil${NBSP}; c’est prévu dans le devis. Chez les éditeurs, la reprise varie${NBSP}: Treatwell écrit ne reprendre que les données de base et les notes techniques, Planity récupère vos prestations, vos prix et vos stocks. Vérifiez ce point avant de signer.`,
      },
    ],
  },
  relatedArticles: {
    title: 'À lire aussi',
    slugs: HAIR_SALON_PAGE_RELATED_ARTICLE_SLUGS,
  },
  contactCta: {
    title: `Un doute sur le bon logiciel pour votre salon${NBSP}?`,
    description: `Décrivez-moi votre salon, votre équipe et votre logiciel actuel en quelques lignes. Je vous réponds sous 24${NBSP}h, et si un logiciel du marché vous suffit, je vous le dis.`,
    button: 'Discuter de mon projet',
  },
}
