import { locations, technologies as tech } from '../facts.ts';
import type { PortfolioContent } from '../schema';

export const frenchContent = {
  locale: 'fr',
  metadata: {
    title: 'Guillaume Becker | Ingénieur logiciel senior & Lead technique',
    description:
      'Ingénieur logiciel senior et responsable d’équipe technique basé à Séoul, spécialisé en développement full-stack, architecture logicielle, développement produit et IA appliquée.',
    ogLocale: 'fr_FR',
  },
  hero: {
    discipline: 'Ingénierie logicielle · Full-stack · IA appliquée',
    heading: 'Ingénieur logiciel senior & Lead technique',
    introduction:
      'Ingénieur logiciel basé à Séoul, je possède plus de 11 ans d’expérience dans le développement de produits logiciels, la conception d’architectures applicatives et la direction d’équipes techniques. Je combine développement full-stack, leadership technique, développement de produits et un intérêt croissant pour l’IA appliquée, tout en restant impliqué dans la réalisation technique.',
    action: 'Découvrir mes projets',
  },
  sections: {
    about: { title: 'À propos', navigationLabel: 'À propos' },
    work: { title: 'Projets sélectionnés', navigationLabel: 'Projets' },
    experience: { title: 'Expérience', navigationLabel: 'Expérience' },
    skills: { title: 'Compétences et expertise', navigationLabel: 'Compétences' },
    education: { title: 'Formation et certification', navigationLabel: 'Formation' },
    contact: { title: 'Me contacter', navigationLabel: 'Contact' },
  },
  about: [
    'J’ai travaillé dans le SaaS industriel, l’IoT, l’EdTech et la fintech. Mon parcours couvre le développement frontend et backend, l’architecture logicielle, la livraison de produits et la direction d’équipes techniques.',
    'J’aime construire des produits de bout en bout, de la définition des besoins techniques et de la conception de l’architecture jusqu’au développement, aux tests et au déploiement. Parmi mes projets personnels récents figurent des plateformes full-stack en TypeScript et Python, avec des API backend, des bases de données et des fonctionnalités intégrant l’IA.',
    'J’accorde une importance particulière à la maintenabilité, à la fiabilité et à la sécurité des logiciels. Je veille aussi à ce que les choix techniques répondent aux besoins du produit.',
  ],
  contact:
    'Pour échanger sur l’ingénierie logicielle, le développement de produits, l’IA appliquée ou la direction d’équipes techniques, vous pouvez me contacter sur LinkedIn.',
  links: { linkedin: 'LinkedIn', github: 'GitHub' },
  experienceDetails: {
    show: 'Voir les détails',
    hide: 'Masquer les détails',
    forCompany: 'pour {company}',
  },
  ui: {
    skipLink: 'Aller au contenu',
    mainNavigation: 'Navigation principale',
    themeGroup: 'Choix du thème',
    themeLabels: { system: 'Système', light: 'Clair', dark: 'Sombre' },
    backToTop: 'Retour en haut',
    sourceCode: 'Code source',
    portraitAlt: 'Portrait de Guillaume Becker',
    languageNavigation: 'Langue',
  },
  dateSeparator: 'à',
  earlierExperienceLabel: 'Premières expériences',
  locationLabels: {
    [locations.seoul]: 'Séoul, Corée du Sud',
    [locations.france]: 'France',
    [locations.toulouseParis]: 'Toulouse/Paris, France',
  },
  selectedWork: [
    {
      id: 'modernization',
      employerId: 'glassdome',
      title: 'Moderniser un frontend sans interrompre les livraisons',
      context: 'Architecture frontend',
      summary:
        'Piloté la migration d’une application React existante vers une plateforme frontend modulaire sous Next.js. La migration permettait la coexistence des anciennes et des nouvelles pages, afin d’améliorer l’architecture tout en poursuivant le développement produit.',
    },
    {
      id: 'exchangeScalability',
      employerId: 'korbit',
      title: 'Faire évoluer une plateforme d’échange de cryptomonnaies en pleine croissance',
      context: 'Développement full-stack et montée en charge',
      summary:
        'Conçu et développé un système d’ordres stop avec le trader de l’entreprise. Des tâches asynchrones sous Ruby on Rails géraient les nouvelles tentatives et les exécutions concurrentes tout en évitant les doublons. Participé à la migration de l’application web de Heroku vers AWS dans le cadre de la séparation des services web et API, dans un contexte de forte croissance du marché.',
    },
    {
      id: 'practices',
      employerId: 'glassdome',
      title: 'Ancrer les pratiques d’ingénierie dans le travail quotidien',
      context: 'Expérience des développeurs & direction d’équipe',
      summary:
        'Piloté des travaux visant à faciliter l’adoption des pratiques d’ingénierie grâce à une documentation claire, aux revues de code, aux bases de test et aux contrôles automatisés. L’objectif était d’aider les équipes à prendre des décisions cohérentes sans ralentir les livraisons quotidiennes.',
    },
  ],
  independentProjects: {
    title: 'Projets personnels',
    sourceLink: 'Voir le code',
    liveLink: 'Voir l’application',
    overviewLink: 'Présentation technique',
    projects: {
      publishingHub: {
        title: 'Publishing Hub',
        context: 'Développement full-stack · Intégration MCP',
        summary:
          'Une plateforme full-stack de publication de contenus intégrant des processus éditoriaux, un accès sécurisé par API et une assistance à la rédaction par IA via le Model Context Protocol (MCP). Développée avec Next.js, NestJS et PostgreSQL, elle sépare la création de contenus assistée par IA de leur validation et de leur publication, qui restent sous le contrôle de l’administrateur.',
      },
      clinicalTrialsExplorer: {
        title: 'Clinical Trials Explorer',
        context: 'IA appliquée · Développement backend · Analyse de données',
        summary:
          'Une application full-stack expérimentale qui transforme des questions en langage naturel en requêtes structurées sur les essais cliniques. Le backend Python utilise un grand modèle de langage (LLM) pour interpréter les questions, puis des règles déterministes pour récupérer et agréger les données. Les résultats sont présentés sous forme de graphiques interactifs avec des références vérifiables.',
      },
    },
  },
  roleTitles: {
    glassdomeHead: 'Responsable de l’ingénierie des applications clientes',
    glassdomeLead: 'Ingénieur logiciel senior / Responsable frontend',
    gofluentLead: 'Responsable du développement frontend',
    awairLead: 'Responsable du développement frontend',
    plutusdsLead: 'Responsable frontend / Chef de produit / Ingénieur logiciel',
    korbitEngineer: 'Ingénieur logiciel',
    earlierEngineer: 'Stages et emplois à temps partiel en développement logiciel',
  },
  experienceCopy: {
    glassdome: {
      summary:
        'Dirigé l’équipe frontend et collaboré avec les équipes backend, Produit, Design et QA pour moderniser la plateforme tout en livrant de nouvelles fonctionnalités. Contribué à la conception de bases communes pour l’authentification et les API, défini les standards frontend et participé aux travaux de recherche et de prototypage en IA appliquée ainsi qu’aux initiatives de sécurité et de conformité.',
      details: [
        'Dirigé une équipe frontend qui comptait jusqu’à sept ingénieurs à mon arrivée, avec des responsabilités de mentorat, d’orientation technique, de participation au recrutement et de coordination des livraisons.',
        'Contribué au développement et à la livraison de solutions d’empreinte carbone des produits (PCF) et d’amélioration continue (CI), destinées à la gestion des émissions de carbone et aux opérations industrielles.',
        'Évalué les applications frontend existantes et piloté une migration progressive vers un espace de travail modulaire React/Next.js, tout en poursuivant les livraisons produit.',
        'Contribué à la mise en place de fondations communes pour les applications industrielles clientes et d’administration, notamment des modules métier réutilisables et une infrastructure d’authentification et d’API.',
        'Contribué à rendre la plateforme logicielle portable entre différents modes de déploiement, permettant son utilisation en mode SaaS hébergé dans le cloud ou son déploiement sur site chez les clients (on-premises).',
        'Amélioré la documentation d’architecture, les standards de développement, les pratiques de revue, les bases de test et l’automatisation CI/CD en collaboration avec les équipes Produit, Design, QA et backend.',
        'Mis en place une gouvernance frontend reposant sur des décisions d’architecture documentées (ADR), des standards de code, des parcours d’intégration, des processus de revue, des pratiques de livraison et des recommandations d’architecture adoptés dans l’ensemble de l’organisation d’ingénierie.',
        'Exploré des usages de l’IA appliquée par la recherche technique et des preuves de concept, notamment des méthodes de développement assisté par l’IA et l’automatisation d’applications de durabilité industrielle.',
        'Piloté et accompagné des initiatives de sécurité et de conformité dans les cadres SOC 2, ISO 27001 et TISAX.',
      ],
    },
    gofluent: {
      summary:
        'Travaillé sur des applications web et mobiles internes, formulé des recommandations d’architecture frontend et contribué à l’amélioration des processus de livraison et de déploiement.',
      details: [],
    },
    awair: {
      summary:
        'Dirigé l’équipe frontend, créé des fondations de plateforme partagées et accompagné la modernisation des applications, l’automatisation des versions et le développement produit avec les autres équipes.',
      details: [
        'Dirigé l’équipe frontend à travers l’accompagnement des ingénieurs, les pratiques d’ingénierie et la coordination entre équipes.',
        'Conçu des fondations frontend partagées, sous forme d’espaces de travail et de monorepos, pour plusieurs produits.',
        'Contribué à la modernisation des applications clientes vers Next.js et à l’amélioration des processus de livraison et de prévisualisation.',
      ],
    },
    plutusds: {
      summary:
        'Assuré la gestion produit et la direction technique frontend pour des applications d’échange de cryptomonnaies et de finance décentralisée (DeFi). Contribué au développement des applications clientes et du socle frontend commun, ainsi qu’aux mises en production et aux outils d’exploitation.',
      details: [
        'Combiné la gestion de produit et la direction frontend pour des plateformes d’échange de cryptomonnaies et des produits DeFi.',
        'Contribué à la réalisation d’interfaces clientes et de fondations frontend réutilisables, ainsi qu’aux processus de livraison et aux outils opérationnels.',
      ],
    },
    korbit: {
      summary:
        'Développé et maintenu des services financiers et de trading de cryptomonnaies, du frontend au backend et à l’infrastructure cloud. Contribué aux fonctionnalités de trading, à la modernisation des applications, à l’intégration de services financiers externes, à la montée en charge et à l’exploitation en production.',
      details: [
        'Conçu et développé un système d’ordres stop avec le trader de l’entreprise, en utilisant Ruby on Rails et delayed_job pour le traitement asynchrone des ordres, avec des mécanismes de gestion des nouvelles tentatives, des exécutions concurrentes et de prévention des ordres en double.',
        'Participé à l’ajout de nouvelles cryptomonnaies sur la plateforme.',
        'Développé les volets frontend et backend des transferts de fonds reliant des services financiers externes aux comptes de la plateforme.',
        'Introduit React dans une application Rails qui reposait sur jQuery.',
        'Contribué à la migration de l’application web de Heroku vers AWS dans le cadre d’une démarche plus large de séparation des services web et API.',
        'Participé aux astreintes, à la résolution des incidents de production et à la surveillance de l’infrastructure avec PagerDuty et Papertrail.',
        'Participé à l’exploitation des portefeuilles connectés (hot wallets) pour les retraits des clients soumis à des contrôles multisignatures.',
        'Travaillé avec GraphQL et contribué aux outils d’administration internes.',
      ],
    },
    earlier: {
      summary:
        'Travaillé sur des projets web et backend chez Webedia et Yoopies pendant mes études.',
      details: [],
    },
  },
  skillGroups: [
    {
      id: 'backend',
      title: 'Développement full-stack et backend',
      items: [
        tech.typescript,
        tech.javascript,
        tech.node,
        tech.nest,
        tech.python,
        tech.fastapi,
        tech.rails,
        'API REST',
        tech.graphql,
        tech.openapi,
        tech.sql,
        tech.postgres,
        tech.drizzle,
        tech.zod,
        'Authentification et autorisation',
        'Conception et validation d’API',
        'Traitement asynchrone',
        'Tâches en arrière-plan',
      ],
    },
    {
      id: 'ai',
      title: 'IA appliquée et intégrations',
      note: 'Expérience pratique acquise à travers des travaux de recherche en entreprise, des preuves de concept et des projets full-stack personnels.',
      items: [
        'Intégration de LLM',
        tech.openai,
        `Model Context Protocol (${tech.mcp})`,
        'Sorties structurées des LLM',
        'Collecte et traitement de données',
        'Processus avec validation humaine',
        'Développement assisté par IA',
      ],
    },
    {
      id: 'frontend',
      title: 'Développement frontend',
      items: [
        tech.react,
        tech.next,
        'Gestion d’état',
        tech.tanstack,
        tech.tailwind,
        'Systèmes de design',
        'Visualisation de données',
        'Accessibilité',
        'Architecture frontend',
        'Internationalisation',
        tech.storybook,
      ],
    },
    {
      id: 'leadership',
      title: 'Architecture et direction technique',
      items: [
        'Architecture logicielle',
        'Conception de systèmes',
        'Montée en charge des applications',
        'Séparation des services',
        'Management des équipes techniques',
        'Animation d’équipe',
        'Stratégie technique',
        'Développement produit',
        'Mentorat',
        'Monorepos',
        'Gouvernance technique',
      ],
    },
    {
      id: 'quality',
      title: 'Qualité logicielle et livraison',
      items: [
        tech.cicd,
        tech.actions,
        tech.playwright,
        tech.jest,
        tech.vitest,
        tech.pytest,
        'Tests d’intégration',
        'Revues de code',
        'Gestion des versions',
        'Exploitation en production',
        'Gestion des incidents',
        'Sécurité et conformité',
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud et observabilité',
      items: [
        tech.aws,
        tech.heroku,
        tech.docker,
        tech.railway,
        tech.cloudflare,
        tech.vercel,
        tech.sentry,
        tech.posthog,
        tech.openTelemetry,
        tech.grafana,
        tech.pagerDuty,
        tech.papertrail,
      ],
    },
  ],
  educationCopy: {
    lca: { title: 'Certification de praticien en analyse du cycle de vie (ACV)' },
    epitech: { title: 'Master en informatique' },
    chungAng: { title: 'Programme d’échange universitaire' },
  },
} as const satisfies PortfolioContent;
