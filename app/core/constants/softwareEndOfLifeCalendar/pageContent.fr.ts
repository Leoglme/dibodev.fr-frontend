import type { DibodevSoftwareEndOfLifeCalendarPageContent } from '~/core/types/DibodevSoftwareEndOfLifeCalendarPage'
import { SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES } from '~/core/constants/softwareEndOfLifeCalendar/pageShared'
import { NBSP } from '~/core/constants/typography'

/** French content of the calendar; every date was read on its official page on 29 December 2026 (addresses in `pageShared.ts`). */
export const SOFTWARE_END_OF_LIFE_CALENDAR_PAGE_CONTENT_FR: DibodevSoftwareEndOfLifeCalendarPageContent = {
  meta: {
    title: `Fins de support 2027${NBSP}: PHP, Windows, Joomla, WordPress`,
    description: `PHP${NBSP}8.2, Windows${NBSP}10, Joomla${NBSP}5, Office, Node.js, Ubuntu${NBSP}: les dates de fin des correctifs de sécurité, lues sur les sources officielles.`,
    inLanguage: 'fr-FR',
    schemaAbout:
      'Dates de fin des correctifs de sécurité de PHP, WordPress, Joomla, Drupal, PrestaShop, Windows, Office, Node.js, MySQL, Ubuntu, Dynamics NAV, SAP ERP 6.0 et VBScript',
  },
  breadcrumbLabel: 'Calendrier des fins de support',
  hero: {
    titlePart1: `Fins de support 2027${NBSP}: `,
    titleHighlight: 'PHP, WordPress, Joomla, Windows…',
    titlePart2: ` le${NBSP}calendrier pour les petites entreprises`,
    description: `Je suis Léo Guillaume (Dibodev), développeur freelance près de Rennes. Je mets à jour PHP, WordPress et Joomla à distance, partout en France. Voici, sur une seule page, le jour où chaque logiciel courant cesse de recevoir des correctifs de sécurité, lu le 29${NBSP}décembre 2026 sur la page officielle de l’éditeur, avec ce que ça change pour votre site ou vos postes.`,
    cta: 'Voir le calendrier',
    ctaSecondary: 'Lire la version de PHP de mon site',
    reassurances: [
      `Dates lues le 29${NBSP}décembre 2026`,
      'Une source officielle par ligne',
      'Classé par date, de 2025 à 2028',
    ],
    stats: [
      { value: '29', label: 'versions de logiciels' },
      { value: '31/12/2026', label: `fin de PHP${NBSP}8.2` },
      { value: '12/10/2027', label: `fin de Joomla${NBSP}5 et de l’ESU Windows${NBSP}10` },
    ],
  },
  table: {
    softwareColumnLabel: 'Logiciel et version',
    whatChangesColumnLabel: 'Ce que ça change',
    endDateColumnLabel: 'Fin des correctifs',
    sourceLinkTemplate: `Source${NBSP}: {publisherName}`,
    readingNoteEmphasizedIntro: `Comment lire ce tableau${NBSP}:`,
    readingNoteText: `«${NBSP}fin de support${NBSP}», ici, c’est la fin des correctifs de sécurité de l’éditeur. Le lendemain, le site ou le PC fonctionne toujours. Mais une faille découverte ensuite ne sera plus corrigée dans cette version.`,
    readingNoteFootnote: `Chaque date vient de la page officielle de l’éditeur, en lien sur sa ligne, lue le 29${NBSP}décembre 2026. Quand l’éditeur propose des correctifs prolongés (Microsoft, Ubuntu), c’est écrit sur la ligne.`,
  },
  periods: {
    endedOrEndingIn2026: {
      eyebrow: 'Déjà terminé, ou fin en 2026',
      title: 'Ces versions ne sont plus suivies, ou plus pour longtemps',
      intro: `Si votre site, votre boutique ou vos postes utilisent l’une d’elles, c’est la priorité. PHP${NBSP}8.2 ne reçoit plus de correctifs après le 31${NBSP}décembre 2026.`,
    },
    endingIn2027: {
      eyebrow: 'Fin en 2027',
      title: 'Les fins de support de 2027',
      intro:
        'Une mise à jour se prévoit quelques mois avant la date, pas la veille. Ces dates-là se préparent dès maintenant.',
    },
    endingIn2028: {
      eyebrow: 'Fin en 2028',
      title: 'Les versions à viser pour une mise à jour',
      intro:
        'Ces versions sont suivies au moins jusqu’en 2028. Ce sont les bonnes cibles pour une mise à jour faite aujourd’hui.',
    },
    withoutFixedDate: {
      eyebrow: 'Sans date annoncée',
      title: `WordPress, PrestaShop${NBSP}8.2 et VBScript n’ont pas de date fixe`,
      intro: 'Leurs éditeurs ne donnent pas de jour précis. Voici ce qu’ils écrivent réellement.',
    },
  },
  entries: {
    drupal7: {
      softwareName: `Drupal${NBSP}7`,
      endOfSecurityFixesLabel: `5${NBSP}janvier 2025`,
      endOfSecurityFixesNote: 'Fin de vie',
      whatChanges: `Plus aucun correctif depuis près de deux ans. Passer à Drupal${NBSP}11 est une migration du site, pas une simple mise à jour.`,
    },
    ubuntu2004: {
      softwareName: `Ubuntu${NBSP}20.04 LTS (serveur)`,
      endOfSecurityFixesLabel: 'Mai 2025',
      endOfSecurityFixesNote: 'Correctifs prolongés avec Ubuntu Pro jusqu’en mai 2030',
      whatChanges: `Sans Ubuntu Pro, le serveur ne reçoit plus les correctifs standard. Demandez la version à votre hébergeur ou à votre infogérant.`,
    },
    prestashop17: {
      softwareName: `PrestaShop${NBSP}1.7`,
      endOfSecurityFixesLabel: `À la sortie de PrestaShop${NBSP}9`,
      endOfSecurityFixesNote: `PrestaShop${NBSP}9 annoncé le 10${NBSP}juin 2025`,
      whatChanges: `PrestaShop avait écrit que la 1.7 ne serait plus maintenue à la sortie de la 9. Une boutique en 1.7 doit passer en 8.2 ou en 9${NBSP}: modules et thème sont à vérifier.`,
    },
    windows10: {
      softwareName: `Windows${NBSP}10 (Famille et${NBSP}Pro)`,
      endOfSecurityFixesLabel: `14${NBSP}octobre 2025`,
      endOfSecurityFixesNote: 'Correctifs prolongés (ESU) possibles, voir 2027',
      whatChanges: `Le PC marche toujours, mais sans ESU il ne reçoit plus de correctifs. Passez à Windows${NBSP}11 si le PC le permet, sinon inscrivez-le à l’ESU.`,
    },
    office2016And2019: {
      softwareName: `Office${NBSP}2016 et Office${NBSP}2019`,
      endOfSecurityFixesLabel: `14${NBSP}octobre 2025`,
      endOfSecurityFixesNote: 'Fin du support étendu',
      whatChanges: `Word, Excel et Outlook s’ouvrent encore, sans correctifs. Ouvrir une pièce jointe piégée devient plus risqué.`,
    },
    joomla4: {
      softwareName: `Joomla${NBSP}4`,
      endOfSecurityFixesLabel: `14${NBSP}octobre 2025`,
      endOfSecurityFixesNote: 'Plus aucun correctif',
      whatChanges: `Le site doit passer en Joomla${NBSP}5 puis en Joomla${NBSP}6, une version après l’autre, en vérifiant le modèle graphique et les extensions.`,
    },
    php81: {
      softwareName: `PHP${NBSP}8.1`,
      endOfSecurityFixesLabel: `31${NBSP}décembre 2025`,
      endOfSecurityFixesNote: 'Fin de vie, comme toutes les versions plus anciennes',
      whatChanges: `Un site en PHP${NBSP}8.1 ou plus ancien ne reçoit plus de correctifs. Votre hébergeur peut aussi cesser de proposer cette version.`,
    },
    mysql80: {
      softwareName: `MySQL${NBSP}8.0`,
      endOfSecurityFixesLabel: `21${NBSP}avril 2026`,
      endOfSecurityFixesNote: `Passé en «${NBSP}Sustaining Support${NBSP}» chez Oracle`,
      whatChanges: `C’est la base de données de beaucoup de sites. Oracle conseille MySQL${NBSP}8.4 LTS. Sur un hébergement mutualisé, c’est en général l’hébergeur qui la change${NBSP}: demandez-lui la date.`,
    },
    node20: {
      softwareName: `Node.js${NBSP}20`,
      endOfSecurityFixesLabel: `30${NBSP}avril 2026`,
      endOfSecurityFixesNote: 'Fin de vie',
      whatChanges: `Concerne les applications web écrites en JavaScript côté serveur. Passer à Node.js${NBSP}24 ou 26, après un test.`,
    },
    windows11Version24h2: {
      softwareName: `Windows${NBSP}11 version 24H2 (Famille et${NBSP}Pro)`,
      endOfSecurityFixesLabel: `13${NBSP}octobre 2026`,
      endOfSecurityFixesNote: 'Fin des mises à jour de cette version',
      whatChanges: `Windows${NBSP}11 reste suivi, mais chaque version a sa date. Installez la version 25H2 ou 26H2 depuis Windows Update.`,
    },
    office2021: {
      softwareName: `Office${NBSP}2021`,
      endOfSecurityFixesLabel: `13${NBSP}octobre 2026`,
      endOfSecurityFixesNote: 'Fin du support',
      whatChanges: `Même situation qu’Office${NBSP}2016${NBSP}: il s’ouvre encore, sans correctifs. Prévoir une version d’Office encore suivie, ou Microsoft 365.`,
    },
    drupal10: {
      softwareName: `Drupal${NBSP}10`,
      endOfSecurityFixesLabel: `11${NBSP}décembre 2026`,
      endOfSecurityFixesNote: 'Fin de vie',
      whatChanges: `Passer à Drupal${NBSP}11, suivi jusqu’à début décembre 2028.`,
    },
    php82: {
      softwareName: `PHP${NBSP}8.2`,
      endOfSecurityFixesLabel: `31${NBSP}décembre 2026`,
      endOfSecurityFixesNote: 'Fin des correctifs de sécurité',
      whatChanges: `Le site continue de marcher, mais une faille découverte après cette date ne sera plus corrigée. Mettre à jour le site, puis passer en PHP${NBSP}8.4.`,
    },
    dynamicsNav2017And2018: {
      softwareName: `Dynamics NAV${NBSP}2017 et 2018 (Navision)`,
      endOfSecurityFixesLabel: `11${NBSP}janvier 2027`,
      endOfSecurityFixesNote: `NAV${NBSP}2018${NBSP}: 11${NBSP}janvier 2028`,
      whatChanges: `L’ERP s’ouvre encore, sans correctifs. La suite prévue par Microsoft est Business Central${NBSP}: une migration à préparer avec votre intégrateur.`,
    },
    windowsServer2016: {
      softwareName: 'Windows Server 2016',
      endOfSecurityFixesLabel: `12${NBSP}janvier 2027`,
      endOfSecurityFixesNote: 'Correctifs prolongés (ESU) payants jusqu’en janvier 2030',
      whatChanges: `Le serveur du bureau (fichiers, logiciel de gestion) ne recevra plus de correctifs. Son remplacement ou sa migration se prévoit dès maintenant.`,
    },
    node22: {
      softwareName: `Node.js${NBSP}22`,
      endOfSecurityFixesLabel: `30${NBSP}avril 2027`,
      endOfSecurityFixesNote: 'Version LTS en maintenance',
      whatChanges: `Passer à Node.js${NBSP}24, suivi jusqu’au 30${NBSP}avril 2028, ou à Node.js${NBSP}26, suivi jusqu’au 30${NBSP}avril 2029.`,
    },
    ubuntu2204: {
      softwareName: `Ubuntu${NBSP}22.04 LTS (serveur)`,
      endOfSecurityFixesLabel: 'Mai 2027',
      endOfSecurityFixesNote: 'Correctifs prolongés avec Ubuntu Pro jusqu’en mai 2032',
      whatChanges: `Fin de la maintenance standard. Passer à Ubuntu${NBSP}24.04 LTS, suivi jusqu’en mai 2029.`,
    },
    windows10ConsumerEsu: {
      softwareName: `Windows${NBSP}10 avec ESU (programme grand public)`,
      endOfSecurityFixesLabel: `12${NBSP}octobre 2027`,
      endOfSecurityFixesNote: 'Fin des correctifs prolongés pour les particuliers',
      whatChanges: `Dernier délai pour un PC Windows${NBSP}10 inscrit à l’ESU grand public. Après, il faut Windows${NBSP}11 ou un autre PC.`,
    },
    joomla5: {
      softwareName: `Joomla${NBSP}5`,
      endOfSecurityFixesLabel: `12${NBSP}octobre 2027`,
      endOfSecurityFixesNote: `Correctifs de sécurité seulement depuis le 13${NBSP}octobre 2026`,
      whatChanges: `Passer à Joomla${NBSP}6, suivi jusqu’au 16${NBSP}octobre 2029, en vérifiant le modèle graphique et les extensions.`,
    },
    windows11Version25h2: {
      softwareName: `Windows${NBSP}11 version 25H2 (Famille et${NBSP}Pro)`,
      endOfSecurityFixesLabel: `12${NBSP}octobre 2027`,
      endOfSecurityFixesNote: 'Fin des mises à jour de cette version',
      whatChanges: 'Laisser Windows Update installer la version suivante suffit, si le PC la reçoit.',
    },
    php83: {
      softwareName: `PHP${NBSP}8.3`,
      endOfSecurityFixesLabel: `31${NBSP}décembre 2027`,
      endOfSecurityFixesNote: 'Correctifs de sécurité seulement depuis fin 2025',
      whatChanges: `Encore suivi toute l’année 2027. Passer en PHP${NBSP}8.4 lors de la prochaine mise à jour du site.`,
    },
    sapErp60: {
      softwareName: `SAP ERP${NBSP}6.0 (ECC)`,
      endOfSecurityFixesLabel: `31${NBSP}décembre 2027`,
      endOfSecurityFixesNote: 'Maintenance prolongée payante jusqu’à fin 2030',
      whatChanges: `Vaut pour les trois derniers «${NBSP}enhancement packages${NBSP}». Le passage à SAP S/4HANA est un long projet, à mener avec un intégrateur SAP.`,
    },
    node24: {
      softwareName: `Node.js${NBSP}24`,
      endOfSecurityFixesLabel: `30${NBSP}avril 2028`,
      endOfSecurityFixesNote: 'Version LTS en maintenance',
      whatChanges: `Encore suivi en 2027. Pour une mise à jour faite maintenant, Node.js${NBSP}26 est suivi un an de plus.`,
    },
    windows11Version26h2: {
      softwareName: `Windows${NBSP}11 version 26H2 (Famille et${NBSP}Pro)`,
      endOfSecurityFixesLabel: `10${NBSP}octobre 2028`,
      endOfSecurityFixesNote: 'Version la plus récente',
      whatChanges: `La version à installer aujourd’hui sur un PC compatible avec Windows${NBSP}11.`,
    },
    drupal11: {
      softwareName: `Drupal${NBSP}11`,
      endOfSecurityFixesLabel: 'Début décembre 2028',
      endOfSecurityFixesNote: 'Jour exact pas encore publié',
      whatChanges: `La version à viser pour un site encore en Drupal${NBSP}10. Drupal${NBSP}12, sorti le 9${NBSP}décembre 2026, est suivi jusqu’à début décembre 2030.`,
    },
    php84: {
      softwareName: `PHP${NBSP}8.4`,
      endOfSecurityFixesLabel: `31${NBSP}décembre 2028`,
      endOfSecurityFixesNote: `PHP${NBSP}8.5 suivi jusqu’au 31${NBSP}décembre 2029`,
      whatChanges: `La version à viser pour un site mis à jour maintenant, si ses extensions la supportent.`,
    },
    wordpress: {
      softwareName: 'WordPress',
      endOfSecurityFixesLabel: 'Pas de date par version',
      endOfSecurityFixesNote: 'Seule la dernière version est officiellement suivie',
      whatChanges: `L’équipe sécurité reporte des correctifs sur d’anciennes versions «${NBSP}par courtoisie${NBSP}», sans dire lesquelles. Restez sur la dernière version, extensions comprises.`,
    },
    prestashop82: {
      softwareName: `PrestaShop${NBSP}8.2`,
      endOfSecurityFixesLabel: `À la sortie de PrestaShop${NBSP}10`,
      endOfSecurityFixesNote: 'Correctifs critiques et de sécurité seulement',
      whatChanges: `En maintenance étendue depuis la sortie de PrestaShop${NBSP}9. Elle s’arrêtera à la sortie de PrestaShop${NBSP}10, sans date annoncée${NBSP}: préparez le passage à la 9.`,
    },
    vbscript: {
      softwareName: `VBScript dans Windows${NBSP}11`,
      endOfSecurityFixesLabel: 'Désactivé par défaut en 2027',
      endOfSecurityFixesNote: 'Puis retiré des versions sorties après 2027',
      whatChanges: `Des macros Excel et des scripts .vbs s’en servent encore. Vérifiez vos fichiers avant d’installer la version 2027 de Windows${NBSP}11.`,
    },
  },
  actions: {
    eyebrow: 'Que faire',
    title: 'Votre site ou votre logiciel est concerné',
    intro: `D’abord savoir quelle version il utilise, ensuite planifier la mise à jour avant la date. Les prix sont publics.`,
    items: {
      phpVersionCheck: {
        title: 'Lire la version de PHP de votre site',
        description: `Entrez l’adresse du site${NBSP}: l’outil gratuit lit la version de PHP quand le serveur l’affiche, et dit s’il faut mettre à jour.`,
        linkLabel: 'Vérifier mon site',
      },
      phpUpdate: {
        title: 'Mettre à jour WordPress, Joomla ou PHP',
        description: `À distance, après une sauvegarde et un test sur une copie${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé, dès 690${NBSP}€ pour un logiciel métier.`,
        linkLabel: `Voir la mise à jour PHP`,
      },
      websiteRepair: {
        title: 'Votre site est tombé après une mise à jour',
        description: `Page blanche, erreur 500 ou «${NBSP}erreur critique${NBSP}» après un changement de version chez l’hébergeur${NBSP}: dépannage à partir de 190${NBSP}€.`,
        linkLabel: 'Voir le dépannage de site',
      },
      vbscriptMacroCheck: {
        title: 'Savoir si vos macros Excel dépendent de VBScript',
        description: `Déposez votre fichier${NBSP}: l’outil gratuit lit les macros dans votre navigateur et montre les lignes à remplacer.`,
        linkLabel: 'Tester mon fichier',
      },
      erpExportWebTool: {
        title: 'Garder votre ERP, ajouter l’outil qui manque',
        description: `Je ne remplace ni SAP ni Dynamics NAV. Je crée un outil web à côté, à partir d’un fichier que vous en exportez${NBSP}: un suivi partagé, avec des statuts et des commentaires.`,
        linkLabel: 'Voir l’outil web à côté d’un ERP',
      },
      maintenance: {
        title: 'Ne plus surveiller ces dates vous-même',
        description: `Une maintenance de 100 à 300${NBSP}€ par mois${NBSP}: mises à jour régulières, sauvegardes, et un œil sur les dates qui concernent votre site.`,
        linkLabel: 'Voir la maintenance',
      },
    },
  },
  sources: {
    eyebrow: 'Sources',
    title: 'Ce que disent vraiment les éditeurs',
    intro: `Les points qui demandent une explication. Chaque ligne du calendrier renvoie aussi vers sa page officielle.`,
    facts: [
      {
        contextLabel: `31${NBSP}décembre 2026`,
        title: `PHP${NBSP}8.2, puis une version par an`,
        text: `PHP${NBSP}8.2 reçoit des correctifs de sécurité jusqu’au 31${NBSP}décembre 2026, PHP${NBSP}8.3 jusqu’au 31${NBSP}décembre 2027, PHP${NBSP}8.4 jusqu’au 31${NBSP}décembre 2028 et PHP${NBSP}8.5 jusqu’au 31${NBSP}décembre 2029.`,
        sourceName: 'PHP, versions prises en charge',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.phpSupportedVersions.url,
      },
      {
        contextLabel: 'Microsoft',
        title: 'Comment lire les dates de Microsoft',
        text: `Microsoft affiche la fin à 6${NBSP}h${NBSP}59, heure du Pacifique, le lendemain du dernier jour de support. Ce calendrier donne ce dernier jour, comme les annonces de Microsoft${NBSP}: le 14${NBSP}octobre 2025 pour Windows${NBSP}10.`,
        sourceName: `Microsoft, cycle de vie de Windows${NBSP}10`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.windows10HomeAndPro.url,
      },
      {
        contextLabel: 'Trois ans au plus',
        title: `Windows${NBSP}10 en entreprise`,
        text: `Une organisation peut acheter l’ESU par licence en volume${NBSP}: 61 dollars par PC la première année, prix doublé chaque année, trois ans au plus après la fin du support.`,
        sourceName: `Microsoft, programme ESU pour Windows${NBSP}10`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.windows10EsuOrganizations.url,
      },
      {
        contextLabel: 'WordPress',
        title: 'Seule la dernière version est officiellement suivie',
        text: `WordPress.org l’écrit sur sa page sécurité. Des correctifs sont reportés sur d’anciennes versions «${NBSP}par courtoisie${NBSP}», sans liste de versions ni date.`,
        sourceName: 'WordPress.org, sécurité',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.wordpressSecurity.url,
      },
      {
        contextLabel: `10${NBSP}juin 2025`,
        title: `PrestaShop${NBSP}9 est sorti, la 1.7 n’est plus maintenue`,
        text: `En janvier 2023, PrestaShop a écrit que la maintenance de la 1.7 s’arrêterait à la sortie de la 9. PrestaShop${NBSP}9 a été annoncé le 10${NBSP}juin 2025. La 8.2 est suivie jusqu’à la sortie de la 10.`,
        sourceName: `PrestaShop, annonce de PrestaShop${NBSP}9`,
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.prestashop9Release.url,
      },
      {
        contextLabel: `21${NBSP}avril 2026`,
        title: `MySQL${NBSP}8.0 passe en «${NBSP}Sustaining Support${NBSP}»`,
        text: `Oracle ne publie plus de nouveaux correctifs pour MySQL${NBSP}8.0 et conseille de passer à MySQL${NBSP}8.4 LTS ou 9.7 LTS.`,
        sourceName: 'MySQL, avis de fin de vie',
        sourceUrl: SOFTWARE_END_OF_LIFE_CALENDAR_SOURCES.mysqlEndOfLifeNotices.url,
      },
    ],
    authorEmphasizedIntro: `Qui tient ce calendrier${NBSP}:`,
    authorText:
      'moi, Léo Guillaume (Dibodev), développeur freelance près de Rennes. Je mets à jour des sites et des logiciels sous PHP, WordPress et Joomla pour des TPE, des indépendants et des associations, à distance, partout en France.',
    authorFootnote: `Une date a changé${NBSP}? Écrivez-moi, je corrige et je date la correction.`,
  },
  faq: {
    eyebrow: 'Questions fréquentes',
    title: `Fins de support${NBSP}: vos questions`,
    questions: [
      {
        question: `Jusqu’à quand PHP${NBSP}8.2 et PHP${NBSP}8.3 sont-ils suivis${NBSP}?`,
        answer: `PHP${NBSP}8.2 reçoit des correctifs de sécurité jusqu’au 31${NBSP}décembre 2026, PHP${NBSP}8.3 jusqu’au 31${NBSP}décembre 2027. PHP${NBSP}8.4 va jusqu’au 31${NBSP}décembre 2028, PHP${NBSP}8.5 jusqu’au 31${NBSP}décembre 2029. PHP${NBSP}8.1 et plus ancien n’en reçoivent plus. Source${NBSP}: php.net, lu le 29${NBSP}décembre 2026.`,
      },
      {
        question: `Mon site s’arrête-t-il le jour de la fin de support${NBSP}?`,
        answer: `Non. Le site ou le PC continue de fonctionner. Ce qui s’arrête, ce sont les correctifs${NBSP}: une faille découverte après la date reste ouverte. Les ennuis arrivent souvent plus tard, quand l’hébergeur retire l’ancienne version de PHP ou qu’une extension ne la supporte plus.`,
      },
      {
        question: `Puis-je encore utiliser Windows${NBSP}10${NBSP}?`,
        answer: `Le support s’est arrêté le 14${NBSP}octobre 2025. Microsoft propose des correctifs prolongés (ESU)${NBSP}: jusqu’au 12${NBSP}octobre 2027 pour le programme grand public, et jusqu’à trois ans après la fin du support pour les organisations. Sans ESU, passez à Windows${NBSP}11 ou changez de PC.`,
      },
      {
        question: `Jusqu’à quand ma version de WordPress est-elle suivie${NBSP}?`,
        answer: `WordPress ne publie pas de date de fin par version. Sa page sécurité dit que seule la dernière version est officiellement suivie, et que des correctifs sont reportés sur d’anciennes versions «${NBSP}par courtoisie${NBSP}». Le plus sûr${NBSP}: la dernière version, avec des extensions à jour.`,
      },
      {
        question: `Joomla${NBSP}4 ou Joomla${NBSP}5${NBSP}: que faire${NBSP}?`,
        answer: `Joomla${NBSP}4 ne reçoit plus rien depuis le 14${NBSP}octobre 2025. Joomla${NBSP}5 reçoit des correctifs de sécurité jusqu’au 12${NBSP}octobre 2027. La cible est Joomla${NBSP}6, suivi jusqu’au 16${NBSP}octobre 2029, en passant une version après l’autre.`,
      },
      {
        question: `Comment savoir quelle version j’utilise${NBSP}?`,
        answer: `PHP${NBSP}: dans l’espace client de votre hébergeur, ou avec l’outil gratuit de ce site, qui la lit quand le serveur l’affiche. Windows${NBSP}: Paramètres, Système, Informations système. Office${NBSP}: dans Word ou Excel, menu Fichier, puis Compte.`,
      },
      {
        question: `Qui peut mettre à jour mon site${NBSP}?`,
        answer: `Votre prestataire actuel, si vous en avez un. Sinon, moi${NBSP}: Léo Guillaume (Dibodev), développeur freelance près de Rennes. Je fais ces mises à jour à distance, partout en France. Mise à jour de WordPress, Joomla ou PHP${NBSP}: 190${NBSP}€ pour un site vitrine, 390${NBSP}€ pour une boutique ou un site chargé, dès 690${NBSP}€ pour un logiciel métier. Site déjà en panne${NBSP}: à partir de 190${NBSP}€. Maintenance${NBSP}: 100 à 300${NBSP}€ par mois.`,
      },
    ],
  },
  relatedArticles: {
    title: 'Pour aller plus loin',
    intro: `Les guides pour passer à une version de PHP suivie et à Joomla${NBSP}6.`,
  },
  contactCta: {
    title: `Une de ces dates concerne votre site${NBSP}?`,
    description: `Envoyez-moi son adresse. Je vous dis par écrit sous 24${NBSP}h ce qu’il utilise et ce qu’il faut prévoir, sans engagement.`,
    button: 'Envoyer l’adresse du site',
  },
}
