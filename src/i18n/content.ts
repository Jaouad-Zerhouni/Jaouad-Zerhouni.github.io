// Translated site content. English lives in src/data/profile.ts; each language below
// overrides only the fields that change. Arrays are matched by position.

import * as base from '../data/profile';
import type { Lang } from './ui';

type Override = Record<string, unknown>;

const fr: Override = {
  profile: {
    role: 'Doctorant en intelligence artificielle appliquée à l’énergie solaire',
    affiliation: 'ENSAM Meknès, Université Moulay Ismail',
    location: 'Meknès, Maroc',
    tagline:
      'Je combine des modèles physiques, statistiques et probabilistes avec l’apprentissage automatique pour modéliser, prévoir et optimiser les systèmes d’énergie solaire.',
    bio: [
      'Je suis doctorant en génie énergétique à l’ENSAM Meknès (Université Moulay Ismail) et ingénieur Arts et Métiers diplômé de la même école.',
      'Ma recherche doctorale porte sur l’énergie solaire. Elle combine des modèles mathématiques, physiques, statistiques et probabilistes avec l’intelligence artificielle pour modéliser, prévoir et optimiser les systèmes d’énergie solaire. Je m’intéresse en particulier au solaire à concentration (CSP) et à ses fluides caloporteurs, à la chaleur solaire pour les procédés industriels (SHIP) et au vecteur hydrogène.',
      'Ces travaux s’appuient sur la prévision de séries temporelles et l’analyse bibliométrique. Ils contribuent à l’intégration de l’énergie solaire au réseau et au dimensionnement de systèmes hybrides avec stockage.',
    ],
  },
  software: {
    tagline: 'D’un export Scopus brut à un corpus que vous pouvez défendre.',
    description:
      'Une suite bibliométrique gratuite, dans le navigateur, qui transforme un export Scopus ou Web of Science brut en corpus vérifiable : DOI manquants retrouvés, sources nommées, affiliations résolues jusqu’à la ville, et références rapprochées de Crossref et OpenAlex. Chaque décision revient à l’utilisateur, et chaque suppression est consignée.',
    team: 'Co-développé avec M. Hosni, I. Medarhri, R. Menaoui (ENSAM Meknès, ENSMR) et J. M. Carrillo de Gea (Universidad de Murcia).',
    products: [
      {
        kind: 'Application web',
        text: 'Sept étapes guidées (DOI, métadonnées, sources, auteurs, affiliations, texte, références), chacune montrant les lignes concernées avant toute modification. Les documents retirés sont écrits dans un fichier avec leur motif.',
        tags: ['7 étapes', 'Crossref', 'OpenAlex'],
        links: [{ label: 'Ouvrir l’application' }],
      },
      {
        kind: 'Application web',
        text: 'Indicateurs, réseaux de co-autorat et de co-citation, cartes thématiques et figures calculés à partir du corpus nettoyé, jusqu’à l’unité interne et la ville de chaque affiliation.',
        tags: ['Réseaux', 'Indicateurs', 'Figures'],
        links: [{ label: 'Ouvrir l’application' }],
      },
      {
        kind: 'Bibliothèque Python',
        text: 'Toute l’analyse sous forme de paquet Python sur PyPI : ce que l’application affiche, vos propres scripts peuvent aussi le calculer. Fonctionne sur un corpus Scopus ou Web of Science nettoyé avec Bibliominer.',
      },
    ],
    stack: ['Python', 'Crossref', 'OpenAlex', 'Scopus', 'Licence MIT'],
  },
  interests: [
    {
      title: 'Solaire à concentration (CSP)',
      text: 'Fluides caloporteurs, comportement thermique et exploitation des centrales CSP assistée par l’IA.',
      alt: 'Capteurs cylindro-paraboliques de la centrale Noor 2, Ouarzazate, Maroc',
    },
    {
      title: 'Prévision solaire',
      text: 'Modèles de séries temporelles pour l’irradiance et la production, des références statistiques à l’apprentissage profond.',
      alt: 'Champs photovoltaïques sous un ciel partiellement nuageux',
    },
    {
      title: 'Chaleur solaire industrielle',
      text: 'Systèmes SHIP : tendances, dimensionnement et intégration de systèmes hybrides avec stockage.',
      alt: 'Centrale cylindro-parabolique sous serre produisant de la vapeur industrielle',
    },
    {
      title: 'Hydrogène & IA',
      text: 'L’intelligence artificielle appliquée au vecteur hydrogène et à son couplage avec les renouvelables.',
      alt: 'Station de recharge en hydrogène',
    },
    {
      title: 'Évaluation du gisement solaire',
      text: 'Variabilité spatio-temporelle de l’irradiance à partir de données satellitaires et de réanalyses (ERA5, MERRA-2, SARAH-3).',
      alt: 'Station de mesure du rayonnement solaire avec pyranomètres et suiveur solaire',
    },
    {
      title: 'Bibliométrie',
      text: 'Cartographier les domaines de recherche avec des indicateurs et des réseaux de co-autorat et de co-citation.',
      alt: 'Réseau de co-occurrence de mots-clés des thèmes de recherche en énergie solaire',
    },
  ],
  publications: [
    { venue: 'Chapitre d’ouvrage', tags: ['Gisement solaire', 'Données satellitaires', 'Statistiques'] },
    { tags: ['IA', 'IoT', 'Revue systématique'] },
    { tags: ['CSP', 'Fluides caloporteurs'] },
    { tags: ['CSP', 'Fluides caloporteurs', 'Bibliométrie'] },
    { tags: ['Hydrogène', 'IA', 'Bibliométrie'] },
  ],
  news: [
    { text: 'Chapitre d’ouvrage sur la variabilité spatio-temporelle du GHI dans cinq villes de l’intérieur du Maroc accepté pour publication.' },
    { text: 'Revue systématique sur l’IA et l’IoT dans l’énergie solaire publiée dans Springer Proceedings in Mathematics & Statistics.' },
    { date: 'Nov. 2025', text: 'Début de mon doctorat en génie énergétique et intelligence artificielle à l’ENSAM Meknès.' },
    { text: 'Deux articles sur les fluides caloporteurs pour le CSP publiés dans E3S Web of Conferences (MSMS2E 2025).' },
    { date: 'Juil. 2025', text: 'Diplômé ingénieur d’État en génie mécanique et énergétique de l’ENSAM Meknès.' },
    { text: 'Article sur l’IA dans l’énergie hydrogène publié dans IEEE Xplore (AI2E 2025, Mascate, Oman).' },
  ],
  education: [
    {
      degree: 'Doctorat en génie énergétique & intelligence artificielle',
      place: 'Meknès, Maroc',
      school: 'ENSAM Meknès, Université Moulay Ismail',
      period: '11/2025 → aujourd’hui',
      points: [
        'Sujet : application de l’intelligence artificielle à l’énergie solaire. Directeur de thèse : Pr Mohamed Hosni.',
        'Modélisation mathématique, physique, statistique et probabiliste des systèmes d’énergie solaire, couplée à l’apprentissage automatique.',
        'Prévision de la production solaire et intégration au réseau.',
      ],
    },
    {
      degree: 'Diplôme d’ingénieur d’État en génie mécanique & énergétique',
      note: 'Niveau Master (Bac+5)',
      place: 'Meknès, Maroc',
      school: 'ENSAM Meknès, Université Moulay Ismail',
      points: [
        'Moyenne générale : 13,81/20. Projet de fin d’études (PFE) : 16,5/20.',
        'Enseignements : systèmes de conversion d’énergie, machines thermiques et hydrauliques, thermique industrielle et combustion, efficacité énergétique et énergies renouvelables, méthodes numériques et probabilités, programmation linéaire et statistiques, modélisation et simulation multiphysique, économie.',
      ],
    },
  ],
  experience: [
    {
      title: 'Stage de fin d’études (PFE)',
      subtitle: 'Énergie intelligente et prévision : apprentissage automatique pour les procédés industriels solaires',
      place: 'Benguerir, Maroc',
      points: [
        'Encadrants : Pr Mohammed Sriti (ENSAM Meknès) et Aabla Yahya (GEP) ; conseiller IA : Pr Mohamed Hosni.',
        'Analyse bibliométrique et bibliographique du SHIP (chaleur solaire pour les procédés industriels) : tendances, contributions majeures et réseaux de collaboration.',
        'Revue systématique des applications de l’IA aux centrales solaires à concentration (CSP).',
        'Modélisation et prévision de séries temporelles météorologiques et de production.',
        'Conception d’un tableau de bord Streamlit pour l’exploration des données météo et la visualisation des résultats.',
      ],
      stack: ['Python', 'Streamlit', 'Séries temporelles', 'Bibliométrie'],
    },
    {
      title: 'Stage de fin d’année (PFA)',
      subtitle: 'Système de direction assistée et analyse prédictive',
      place: 'Casablanca, Maroc',
      points: [
        'Étude bibliographique et cinématique des systèmes de direction assistée hydraulique.',
        'Modèles prédictifs appliqués à la ligne de production.',
        'Développement d’une plateforme intelligente de suivi et d’aide à la décision.',
      ],
      stack: ['Apprentissage automatique', 'Hydraulique', 'Aide à la décision'],
    },
  ],
  skills: [
    { group: 'Programmation' },
    { group: 'IA & science des données' },
    { group: 'Simulation & CAO' },
    { group: 'Cloud & outils' },
    { group: 'Données climatiques' },
  ],
  statistics: ['Kruskal–Wallis', 'Post-hoc de Dunn', 'Mann–Kendall', 'Pente de Sen', 'Décomposition STL', 'Analyse de corrélation'],
  competitive: {
    contests: [
      { detail: 'Moroccan National Programming Contest (UM6P, Benguerir)', date: 'Févr. 2024' },
      { detail: 'Moroccan National Programming Contest', date: 'Oct. 2022' },
      { detail: 'Semaine des carrières de l’ingénieur, 2e édition (Université Privée de Fès)', date: 'Mai 2022' },
      { detail: '1re édition, club E++ (UM6P, Benguerir)', date: 'Mars 2022' },
      { detail: 'Défi de programmation de la branche étudiante IEEE' },
    ],
  },
  languages: [
    { name: 'Tarifit', level: 'Maternelle' },
    { name: 'Arabe', level: 'Maternelle' },
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Courant' },
  ],
};

const es: Override = {
  profile: {
    role: 'Doctorando en inteligencia artificial aplicada a la energía solar',
    affiliation: 'ENSAM Meknès, Universidad Moulay Ismail',
    location: 'Meknès, Marruecos',
    tagline:
      'Combino modelos físicos, estadísticos y probabilísticos con aprendizaje automático para modelizar, predecir y optimizar sistemas de energía solar.',
    bio: [
      'Soy doctorando en ingeniería energética en la ENSAM Meknès (Universidad Moulay Ismail) e ingeniero Arts et Métiers por la misma escuela.',
      'Mi investigación doctoral se centra en la energía solar. Combina modelos matemáticos, físicos, estadísticos y probabilísticos con inteligencia artificial para modelizar, predecir y optimizar sistemas de energía solar. Me interesan en particular la energía solar de concentración (CSP) y sus fluidos caloportadores, el calor solar para procesos industriales (SHIP) y el vector hidrógeno.',
      'Este trabajo se apoya en la predicción de series temporales y en el análisis bibliométrico. Contribuye a la integración de la energía solar en la red y al dimensionamiento de sistemas híbridos con almacenamiento.',
    ],
  },
  software: {
    tagline: 'De una exportación bruta de Scopus a un corpus que puedes defender.',
    description:
      'Una suite bibliométrica gratuita, en el navegador, que convierte una exportación bruta de Scopus o Web of Science en un corpus auditable: DOI recuperados, fuentes identificadas, afiliaciones resueltas hasta la ciudad y referencias conciliadas con Crossref y OpenAlex. Cada decisión es del usuario y cada eliminación queda registrada.',
    team: 'Desarrollado junto con M. Hosni, I. Medarhri, R. Menaoui (ENSAM Meknès, ENSMR) y J. M. Carrillo de Gea (Universidad de Murcia).',
    products: [
      {
        kind: 'Aplicación web',
        text: 'Siete pasos guiados (DOI, metadatos, fuentes, autores, afiliaciones, texto, referencias), cada uno con una vista previa de las filas afectadas antes de aplicar nada. Los documentos eliminados se guardan en un archivo con el motivo.',
        tags: ['7 pasos', 'Crossref', 'OpenAlex'],
        links: [{ label: 'Abrir la aplicación' }],
      },
      {
        kind: 'Aplicación web',
        text: 'Indicadores, redes de coautoría y cocitación, mapas temáticos y figuras calculados a partir del corpus depurado, hasta la unidad interna y la ciudad de cada afiliación.',
        tags: ['Redes', 'Indicadores', 'Figuras'],
        links: [{ label: 'Abrir la aplicación' }],
      },
      {
        kind: 'Biblioteca de Python',
        text: 'Todo el análisis como paquete de Python en PyPI: lo que muestra la aplicación también lo pueden calcular tus propios scripts. Funciona con un corpus de Scopus o Web of Science depurado con Bibliominer.',
      },
    ],
    stack: ['Python', 'Crossref', 'OpenAlex', 'Scopus', 'Licencia MIT'],
  },
  interests: [
    {
      title: 'Energía solar de concentración',
      text: 'Fluidos caloportadores, comportamiento térmico y operación de centrales CSP asistida por IA.',
      alt: 'Colectores cilindroparabólicos de la central Noor 2, Ouarzazate, Marruecos',
    },
    {
      title: 'Predicción solar',
      text: 'Modelos de series temporales para la irradiancia y la generación, desde referencias estadísticas hasta el aprendizaje profundo.',
      alt: 'Campos fotovoltaicos bajo un cielo parcialmente nublado',
    },
    {
      title: 'Calor solar para la industria',
      text: 'Sistemas SHIP: tendencias, dimensionamiento e integración de sistemas híbridos con almacenamiento.',
      alt: 'Planta cilindroparabólica en invernadero que produce vapor industrial',
    },
    {
      title: 'Hidrógeno e IA',
      text: 'Inteligencia artificial aplicada al vector hidrógeno y a su acoplamiento con las renovables.',
      alt: 'Estación de repostaje de hidrógeno',
    },
    {
      title: 'Evaluación del recurso solar',
      text: 'Variabilidad espaciotemporal de la irradiancia a partir de datos satelitales y reanálisis (ERA5, MERRA-2, SARAH-3).',
      alt: 'Estación de medida de radiación solar con piranómetros y seguidor solar',
    },
    {
      title: 'Bibliometría',
      text: 'Cartografiar campos de investigación con indicadores y redes de coautoría y cocitación.',
      alt: 'Red de coocurrencia de palabras clave de temas de investigación en energía solar',
    },
  ],
  publications: [
    { venue: 'Capítulo de libro', tags: ['Recurso solar', 'Datos satelitales', 'Estadística'] },
    { tags: ['IA', 'IoT', 'Revisión sistemática'] },
    { tags: ['CSP', 'Fluidos caloportadores'] },
    { tags: ['CSP', 'Fluidos caloportadores', 'Bibliometría'] },
    { tags: ['Hidrógeno', 'IA', 'Bibliometría'] },
  ],
  news: [
    { text: 'Aceptado para publicación un capítulo de libro sobre la variabilidad espaciotemporal del GHI en cinco ciudades del interior de Marruecos.' },
    { text: 'Revisión sistemática sobre IA e IoT en energía solar publicada en Springer Proceedings in Mathematics & Statistics.' },
    { date: 'Nov. 2025', text: 'Inicio de mi doctorado en ingeniería energética e inteligencia artificial en la ENSAM Meknès.' },
    { text: 'Dos artículos sobre fluidos caloportadores para CSP publicados en E3S Web of Conferences (MSMS2E 2025).' },
    { date: 'Jul. 2025', text: 'Titulado como ingeniero de Estado en ingeniería mecánica y energética por la ENSAM Meknès.' },
    { text: 'Artículo sobre IA en la energía del hidrógeno publicado en IEEE Xplore (AI2E 2025, Mascate, Omán).' },
  ],
  education: [
    {
      degree: 'Doctorado en ingeniería energética e inteligencia artificial',
      place: 'Meknès, Marruecos',
      school: 'ENSAM Meknès, Universidad Moulay Ismail',
      period: '11/2025 → actualidad',
      points: [
        'Tema: aplicación de la inteligencia artificial a la energía solar. Director: Prof. Mohamed Hosni.',
        'Modelización matemática, física, estadística y probabilística de sistemas de energía solar, combinada con aprendizaje automático.',
        'Predicción de la generación solar e integración en la red.',
      ],
    },
    {
      degree: 'Título de ingeniero de Estado en ingeniería mecánica y energética',
      note: 'Nivel de máster',
      place: 'Meknès, Marruecos',
      school: 'ENSAM Meknès, Universidad Moulay Ismail',
      points: [
        'Nota media: 13,81/20. Trabajo de fin de estudios (PFE): 16,5/20.',
        'Asignaturas: sistemas de conversión de energía, máquinas térmicas e hidráulicas, ingeniería térmica industrial y combustión, eficiencia energética y energías renovables, métodos numéricos y probabilidad, programación lineal y estadística, modelización y simulación multifísica, economía.',
      ],
    },
  ],
  experience: [
    {
      title: 'Prácticas de fin de estudios (PFE)',
      subtitle: 'Energía inteligente y predicción: aprendizaje automático en procesos industriales solares',
      place: 'Benguerir, Marruecos',
      points: [
        'Supervisores: Prof. Mohammed Sriti (ENSAM Meknès) y Aabla Yahya (GEP); asesor de IA: Prof. Mohamed Hosni.',
        'Análisis bibliométrico y bibliográfico del SHIP (calor solar para procesos industriales): tendencias, contribuciones principales y redes de colaboración.',
        'Revisión sistemática de las aplicaciones de la IA a las centrales solares de concentración (CSP).',
        'Modelización y predicción de series temporales meteorológicas y de generación.',
        'Diseño de un panel en Streamlit para explorar datos meteorológicos y visualizar resultados.',
      ],
      stack: ['Python', 'Streamlit', 'Series temporales', 'Bibliometría'],
    },
    {
      title: 'Prácticas de fin de curso (PFA)',
      subtitle: 'Sistema de dirección asistida y análisis predictivo',
      place: 'Casablanca, Marruecos',
      points: [
        'Estudio bibliográfico y cinemático de los sistemas de dirección asistida hidráulica.',
        'Modelos predictivos aplicados a la línea de producción.',
        'Desarrollo de una plataforma inteligente de seguimiento y apoyo a la decisión.',
      ],
      stack: ['Aprendizaje automático', 'Hidráulica', 'Apoyo a la decisión'],
    },
  ],
  skills: [
    { group: 'Programación' },
    { group: 'IA y ciencia de datos' },
    { group: 'Simulación y CAD' },
    { group: 'Nube y herramientas' },
    { group: 'Datos climáticos' },
  ],
  statistics: ['Kruskal–Wallis', 'Post-hoc de Dunn', 'Mann–Kendall', 'Pendiente de Sen', 'Descomposición STL', 'Análisis de correlación'],
  competitive: {
    contests: [
      { detail: 'Moroccan National Programming Contest (UM6P, Benguerir)', date: 'Feb. 2024' },
      { detail: 'Moroccan National Programming Contest', date: 'Oct. 2022' },
      { detail: 'Semana de las carreras de ingeniería, 2.ª edición (Université Privée de Fès)', date: 'May. 2022' },
      { detail: '1.ª edición, club E++ (UM6P, Benguerir)', date: 'Mar. 2022' },
      { detail: 'Reto de programación de la rama estudiantil del IEEE' },
    ],
  },
  languages: [
    { name: 'Tarifit', level: 'Nativo' },
    { name: 'Árabe', level: 'Nativo' },
    { name: 'Francés', level: 'Fluido' },
    { name: 'Inglés', level: 'Fluido' },
  ],
};

const it: Override = {
  profile: {
    role: 'Dottorando in intelligenza artificiale applicata all’energia solare',
    affiliation: 'ENSAM Meknès, Università Moulay Ismail',
    location: 'Meknès, Marocco',
    tagline:
      'Combino modelli fisici, statistici e probabilistici con l’apprendimento automatico per modellare, prevedere e ottimizzare i sistemi a energia solare.',
    bio: [
      'Sono dottorando in ingegneria energetica all’ENSAM Meknès (Università Moulay Ismail) e ingegnere Arts et Métiers laureato nella stessa scuola.',
      'La mia ricerca di dottorato riguarda l’energia solare. Combina modelli matematici, fisici, statistici e probabilistici con l’intelligenza artificiale per modellare, prevedere e ottimizzare i sistemi a energia solare. Mi occupo in particolare del solare a concentrazione (CSP) e dei suoi fluidi termovettori, del calore solare per i processi industriali (SHIP) e del vettore idrogeno.',
      'Questo lavoro si basa sulla previsione di serie temporali e sull’analisi bibliometrica. Contribuisce all’integrazione dell’energia solare nella rete e al dimensionamento di sistemi ibridi con accumulo.',
    ],
  },
  software: {
    tagline: 'Da un export grezzo di Scopus a un corpus che puoi difendere.',
    description:
      'Una suite bibliometrica gratuita, nel browser, che trasforma un export grezzo di Scopus o Web of Science in un corpus verificabile: DOI mancanti recuperati, fonti identificate, affiliazioni risolte fino alla città e riferimenti riconciliati con Crossref e OpenAlex. Ogni decisione spetta all’utente e ogni rimozione viene registrata.',
    team: 'Sviluppato insieme a M. Hosni, I. Medarhri, R. Menaoui (ENSAM Meknès, ENSMR) e J. M. Carrillo de Gea (Universidad de Murcia).',
    products: [
      {
        kind: 'Applicazione web',
        text: 'Sette passaggi guidati (DOI, metadati, fonti, autori, affiliazioni, testo, riferimenti), ognuno con un’anteprima delle righe interessate prima di applicare qualsiasi modifica. I documenti rimossi vengono salvati in un file con il motivo.',
        tags: ['7 passaggi', 'Crossref', 'OpenAlex'],
        links: [{ label: 'Apri l’applicazione' }],
      },
      {
        kind: 'Applicazione web',
        text: 'Indicatori, reti di co-autorialità e co-citazione, mappe tematiche e figure calcolati dal corpus ripulito, fino all’unità interna e alla città di ogni affiliazione.',
        tags: ['Reti', 'Indicatori', 'Figure'],
        links: [{ label: 'Apri l’applicazione' }],
      },
      {
        kind: 'Libreria Python',
        text: 'L’intera analisi come pacchetto Python su PyPI: ciò che l’applicazione mostra, i tuoi script possono calcolarlo. Funziona su un corpus Scopus o Web of Science ripulito con Bibliominer.',
      },
    ],
    stack: ['Python', 'Crossref', 'OpenAlex', 'Scopus', 'Licenza MIT'],
  },
  interests: [
    {
      title: 'Solare a concentrazione',
      text: 'Fluidi termovettori, comportamento termico e gestione degli impianti CSP assistita dall’IA.',
      alt: 'Collettori parabolici lineari della centrale Noor 2, Ouarzazate, Marocco',
    },
    {
      title: 'Previsione solare',
      text: 'Modelli di serie temporali per irraggiamento e produzione, dai riferimenti statistici al deep learning.',
      alt: 'Campi fotovoltaici sotto un cielo parzialmente nuvoloso',
    },
    {
      title: 'Calore solare per l’industria',
      text: 'Sistemi SHIP: tendenze, dimensionamento e integrazione di sistemi ibridi con accumulo.',
      alt: 'Impianto a collettori parabolici in serra che produce vapore industriale',
    },
    {
      title: 'Idrogeno e IA',
      text: 'Intelligenza artificiale applicata al vettore idrogeno e al suo accoppiamento con le rinnovabili.',
      alt: 'Stazione di rifornimento di idrogeno',
    },
    {
      title: 'Valutazione della risorsa solare',
      text: 'Variabilità spazio-temporale dell’irraggiamento da dati satellitari e rianalisi (ERA5, MERRA-2, SARAH-3).',
      alt: 'Stazione di misura della radiazione solare con piranometri e inseguitore solare',
    },
    {
      title: 'Bibliometria',
      text: 'Mappare i campi di ricerca con indicatori e reti di co-autorialità e co-citazione.',
      alt: 'Rete di co-occorrenza di parole chiave sui temi di ricerca dell’energia solare',
    },
  ],
  publications: [
    { venue: 'Capitolo di libro', tags: ['Risorsa solare', 'Dati satellitari', 'Statistica'] },
    { tags: ['IA', 'IoT', 'Revisione sistematica'] },
    { tags: ['CSP', 'Fluidi termovettori'] },
    { tags: ['CSP', 'Fluidi termovettori', 'Bibliometria'] },
    { tags: ['Idrogeno', 'IA', 'Bibliometria'] },
  ],
  news: [
    { text: 'Accettato per la pubblicazione un capitolo di libro sulla variabilità spazio-temporale del GHI in cinque città dell’entroterra marocchino.' },
    { text: 'Revisione sistematica su IA e IoT nell’energia solare pubblicata in Springer Proceedings in Mathematics & Statistics.' },
    { date: 'Nov. 2025', text: 'Inizio del mio dottorato in ingegneria energetica e intelligenza artificiale all’ENSAM Meknès.' },
    { text: 'Due articoli sui fluidi termovettori per il CSP pubblicati in E3S Web of Conferences (MSMS2E 2025).' },
    { date: 'Lug. 2025', text: 'Laurea di ingegnere di Stato in ingegneria meccanica ed energetica all’ENSAM Meknès.' },
    { text: 'Articolo sull’IA nell’energia a idrogeno pubblicato su IEEE Xplore (AI2E 2025, Mascate, Oman).' },
  ],
  education: [
    {
      degree: 'Dottorato in ingegneria energetica e intelligenza artificiale',
      place: 'Meknès, Marocco',
      school: 'ENSAM Meknès, Università Moulay Ismail',
      period: '11/2025 → oggi',
      points: [
        'Tema: applicazione dell’intelligenza artificiale all’energia solare. Relatore: Prof. Mohamed Hosni.',
        'Modellazione matematica, fisica, statistica e probabilistica dei sistemi a energia solare, abbinata all’apprendimento automatico.',
        'Previsione della produzione solare e integrazione nella rete.',
      ],
    },
    {
      degree: 'Diploma di ingegnere di Stato in ingegneria meccanica ed energetica',
      note: 'Livello di laurea magistrale',
      place: 'Meknès, Marocco',
      school: 'ENSAM Meknès, Università Moulay Ismail',
      points: [
        'Media finale: 13,81/20. Tesi di fine studi (PFE): 16,5/20.',
        'Insegnamenti: sistemi di conversione dell’energia, macchine termiche e idrauliche, termotecnica industriale e combustione, efficienza energetica ed energie rinnovabili, metodi numerici e probabilità, programmazione lineare e statistica, modellazione e simulazione multifisica, economia.',
      ],
    },
  ],
  experience: [
    {
      title: 'Tirocinio di fine studi (PFE)',
      subtitle: 'Energia intelligente e previsione: apprendimento automatico nei processi industriali solari',
      place: 'Benguerir, Marocco',
      points: [
        'Supervisori: Prof. Mohammed Sriti (ENSAM Meknès) e Aabla Yahya (GEP); consulente IA: Prof. Mohamed Hosni.',
        'Analisi bibliometrica e bibliografica dello SHIP (calore solare per processi industriali): tendenze, contributi principali e reti di collaborazione.',
        'Revisione sistematica delle applicazioni dell’IA agli impianti solari a concentrazione (CSP).',
        'Modellazione e previsione di serie temporali meteorologiche e di produzione.',
        'Progettazione di una dashboard Streamlit per l’esplorazione dei dati meteo e la visualizzazione dei risultati.',
      ],
      stack: ['Python', 'Streamlit', 'Serie temporali', 'Bibliometria'],
    },
    {
      title: 'Tirocinio di fine anno (PFA)',
      subtitle: 'Sistema di servosterzo e analisi predittiva',
      place: 'Casablanca, Marocco',
      points: [
        'Studio bibliografico e cinematico dei sistemi di servosterzo idraulico.',
        'Modelli predittivi applicati alla linea di produzione.',
        'Sviluppo di una piattaforma intelligente di monitoraggio e supporto alle decisioni.',
      ],
      stack: ['Apprendimento automatico', 'Idraulica', 'Supporto alle decisioni'],
    },
  ],
  skills: [
    { group: 'Programmazione' },
    { group: 'IA e data science' },
    { group: 'Simulazione e CAD' },
    { group: 'Cloud e strumenti' },
    { group: 'Dati climatici' },
  ],
  statistics: ['Kruskal–Wallis', 'Post-hoc di Dunn', 'Mann–Kendall', 'Pendenza di Sen', 'Decomposizione STL', 'Analisi di correlazione'],
  competitive: {
    contests: [
      { detail: 'Moroccan National Programming Contest (UM6P, Benguerir)', date: 'Feb. 2024' },
      { detail: 'Moroccan National Programming Contest', date: 'Ott. 2022' },
      { detail: 'Settimana delle carriere in ingegneria, 2ª edizione (Université Privée de Fès)', date: 'Mag. 2022' },
      { detail: '1ª edizione, club E++ (UM6P, Benguerir)', date: 'Mar. 2022' },
      { detail: 'Sfida di programmazione del ramo studentesco IEEE' },
    ],
  },
  languages: [
    { name: 'Tarifit', level: 'Madrelingua' },
    { name: 'Arabo', level: 'Madrelingua' },
    { name: 'Francese', level: 'Fluente' },
    { name: 'Inglese', level: 'Fluente' },
  ],
};

const overrides: Partial<Record<Lang, Override>> = { fr, es, it };

// Deep merge: objects by key, arrays by position, everything else replaced.
function merge<T>(baseValue: T, over: unknown): T {
  if (over === undefined) return baseValue;
  if (Array.isArray(baseValue) && Array.isArray(over)) {
    return baseValue.map((item, i) => merge(item, over[i])) as T;
  }
  if (baseValue && typeof baseValue === 'object' && over && typeof over === 'object' && !Array.isArray(over)) {
    const out: Record<string, unknown> = { ...(baseValue as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over)) out[k] = merge(out[k], v);
    return out as T;
  }
  return over as T;
}

const english = {
  profile: base.profile,
  software: base.software,
  interests: base.interests,
  publications: base.publications,
  news: base.news,
  education: base.education,
  experience: base.experience,
  skills: base.skills,
  statistics: base.statistics,
  competitive: base.competitive,
  languages: base.languages,
};

export type Content = typeof english;

export function getContent(lang: Lang): Content {
  const o = overrides[lang];
  return o ? merge(english, o) : english;
}
