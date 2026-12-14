// All site content lives here. Edit this file to update the website.

export const profile = {
  name: 'Jaouad Zerhouni',
  role: 'PhD Student in Artificial Intelligence Applied to Solar Energy',
  shortRole: 'PhD Student · Energy Engineering & AI',
  affiliation: 'ENSAM Meknès, Moulay Ismail University',
  location: 'Meknès, Morocco',
  email: 'jaouadzerhouni01@gmail.com',
  tagline:
    'I combine physical, statistical and probabilistic models with machine learning to model, forecast and optimise solar energy systems.',
  bio: [
    'I am a PhD student in energy engineering at ENSAM Meknès (Moulay Ismail University), and an Arts et Métiers engineer from the same school.',
    'My doctoral research focuses on solar energy. It combines mathematical, physical, statistical and probabilistic models with artificial intelligence to model, forecast and optimise solar energy systems. I focus in particular on concentrated solar power (CSP) and its heat transfer fluids, solar heat for industrial processes (SHIP), and the hydrogen vector.',
    'This work draws on time-series forecasting and bibliometric analysis. It supports the integration of solar energy into the grid and the sizing of hybrid systems with storage.',
  ],
  links: {
    orcid: 'https://orcid.org/0009-0008-7589-5706',
    scopus: 'https://www.scopus.com/authid/detail.uri?authorId=59962429900',
    linkedin: 'https://www.linkedin.com/in/jaouad-zerhouni-086670425/',
    github: 'https://github.com/Jaouad-Zerhouni',
  },
};

export const software = {
  name: 'Bibliominer',
  tagline: 'From a raw Scopus export to a corpus you can defend.',
  logo: '/logos/tools/bibliominer.svg',
  description:
    'A free, browser-based bibliometric suite that turns a raw Scopus or Web of Science export into an auditable corpus: missing DOIs recovered, venues named, affiliations resolved down to the city, and references reconciled against Crossref and OpenAlex. Every decision is the user’s, and every removal is logged.',
  team: 'Co-developed with M. Hosni, I. Medarhri, R. Menaoui (ENSAM Meknès, ENSMR) and J. M. Carrillo de Gea (Universidad de Murcia).',
  site: { label: 'bibliominer.org', url: 'https://www.bibliominer.org/' },
  products: [
    {
      name: 'Bibliominer Cleaning',
      kind: 'Web app',
      logo: '/logos/tools/bibliominer.svg',
      text: 'Seven guided steps (DOI, metadata, sources, authors, affiliations, text, references), each previewing the affected rows before anything is applied. Removed documents are written to a file with the reason.',
      tags: ['7 steps', 'Crossref', 'OpenAlex'],
      links: [{ label: 'Open the app', url: 'https://cleaning.bibliominer.org', primary: true }],
    },
    {
      name: 'Bibliominer Analysis',
      kind: 'Web app',
      logo: '/logos/tools/bibliominer.svg',
      text: 'Indicators, co-authorship and co-citation networks, thematic maps and figures computed from the cleaned corpus, down to the internal unit and the city of each affiliation.',
      tags: ['Networks', 'Indicators', 'Figures'],
      links: [{ label: 'Open the app', url: 'https://analysis.bibliominer.org', primary: true }],
    },
    {
      name: 'bibliominer-analysis',
      kind: 'Python library',
      logo: '/logos/tools/pypi.svg',
      text: 'The whole analysis as a Python package on PyPI: anything the app shows, your own scripts can compute too. Works on a Scopus or Web of Science corpus cleaned with Bibliominer.',
      tags: ['PyPI', 'Python', 'MIT'],
      links: [
        { label: 'PyPI', url: 'https://pypi.org/project/bibliominer-analysis/', primary: true },
        { label: 'GitHub', url: 'https://github.com/Jaouad-Zerhouni/bibliominer-analysis' },
      ],
    },
  ],
  indicators: ['Lotka', 'Bradford', 'Zipf', 'h-index', 'g-index', 'co-citation', 'bibliographic coupling', 'co-word', 'thematic map', 'historiograph', 'RPYS', 'trend topics'],
  stack: ['Python', 'Crossref', 'OpenAlex', 'Scopus', 'MIT licence'],
};

export const interests = [
  {
    title: 'Concentrated Solar Power',
    text: 'Heat transfer fluids, thermal behaviour and AI-assisted operation of CSP plants.',
    image: '/images/research/csp.jpg',
    alt: 'Parabolic trough collectors at the Noor 2 solar power station, Ouarzazate, Morocco',
    credit: { text: 'Noor 2, Ouarzazate · Richard Allaway, CC BY 2.0', url: 'https://www.flickr.com/photos/16287002@N00/49151044547' },
  },
  {
    title: 'Solar Forecasting',
    text: 'Time-series models for irradiance and generation, from statistical baselines to deep learning.',
    image: '/images/research/forecasting.jpg',
    alt: 'Photovoltaic arrays under a partly cloudy sky',
    credit: { text: 'USDA, public domain', url: 'https://www.flickr.com/photos/41284017@N08/6282569591' },
  },
  {
    title: 'Solar Heat for Industry',
    text: 'SHIP systems: trends, sizing, and integration of hybrid systems with storage.',
    image: '/images/research/ship.jpg',
    alt: 'Enclosed parabolic trough plant producing industrial steam',
    credit: { text: 'GlassPoint Solar, CC BY-SA 3.0', url: 'https://commons.wikimedia.org/w/index.php?curid=46892194' },
  },
  {
    title: 'Hydrogen & AI',
    text: 'Artificial intelligence applied to the hydrogen vector and to coupling it with renewables.',
    image: '/images/research/hydrogen.jpg',
    alt: 'Hydrogen refuelling station',
    credit: { text: 'Tiia Monto, CC BY 4.0', url: 'https://commons.wikimedia.org/w/index.php?curid=195460016' },
  },
  {
    title: 'Solar Resource Assessment',
    text: 'Spatio-temporal variability of irradiance from satellite data and reanalyses (ERA5, MERRA-2, SARAH-3).',
    image: '/images/research/resource.jpg',
    alt: 'Solar radiation measurement station with pyranometers and a sun tracker',
    credit: { text: 'NREL station · steel & silicon, CC BY 2.0', url: 'https://www.flickr.com/photos/47624016@N03/4367190700' },
  },
  {
    title: 'Bibliometrics',
    text: 'Mapping research fields with indicators, co-authorship and co-citation networks.',
    image: '/images/research/bibliometrics.jpg',
    alt: 'Keyword co-occurrence network of solar energy research topics',
  },
];

export type Publication = {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  details?: string;
  year: number;
  type: 'Conference paper' | 'Book chapter';
  status?: string;
  publisher: 'Springer' | 'IEEE' | 'EDP Sciences' | 'Forthcoming';
  doi?: string;
  url?: string;
  tags: string[];
  bibtype: 'inproceedings' | 'incollection';
  pages?: string;
};

export const publications: Publication[] = [
  {
    id: 'zerhouni2026ghi',
    title:
      'Spatio-Temporal Variability of Global Horizontal Irradiance across Five Inland Moroccan Cities: A Five-Year Satellite-Based Analysis (2019–2023)',
    authors: ['J. Zerhouni', 'M. Hosni', 'I. Medarhri'],
    venue: 'Book chapter',
    year: 2026,
    type: 'Book chapter',
    status: 'Accepted',
    publisher: 'Forthcoming',
    tags: ['Solar resource', 'Satellite data', 'Statistics'],
    bibtype: 'incollection',
  },
  {
    id: 'zerhouni2026aiiot',
    title: 'Artificial Intelligence and Internet of Things in Solar Energy: A Systematic Literature Review',
    authors: ['J. Zerhouni', 'I. El Ouadi', 'M. Hosni', "M'Bark Bakkas"],
    venue: 'Springer Proceedings in Mathematics & Statistics',
    details: 'Mathematics and Intelligent Systems in Industry, pp. 301–316',
    year: 2026,
    type: 'Conference paper',
    publisher: 'Springer',
    doi: '10.1007/978-3-032-17079-8_19',
    tags: ['AI', 'IoT', 'Systematic review'],
    bibtype: 'inproceedings',
    pages: '301--316',
  },
  {
    id: 'yahya2025silicone',
    title: 'An Overview of Silicone-Based Heat Transfer Fluids in Concentrated Solar Power Systems',
    authors: ['A. Yahya', 'J. Zerhouni', 'E. G. Bennouna', 'N. Boutammachte', 'A. Lagrioui'],
    venue: 'E3S Web of Conferences',
    details: 'vol. 649, 01007 · MSMS2E 2025',
    year: 2025,
    type: 'Conference paper',
    publisher: 'EDP Sciences',
    doi: '10.1051/e3sconf/202564901007',
    tags: ['CSP', 'Heat transfer fluids'],
    bibtype: 'inproceedings',
    pages: '01007',
  },
  {
    id: 'yahya2025htf',
    title: 'Heat Transfer Fluids for Concentrated Solar Power: A Comprehensive Bibliometric Analysis',
    authors: ['A. Yahya', 'J. Zerhouni', 'E. G. Bennouna', 'N. Boutammachte', 'A. Lagrioui'],
    venue: 'E3S Web of Conferences',
    details: 'vol. 649, 01016 · MSMS2E 2025',
    year: 2025,
    type: 'Conference paper',
    publisher: 'EDP Sciences',
    doi: '10.1051/e3sconf/202564901016',
    tags: ['CSP', 'Heat transfer fluids', 'Bibliometrics'],
    bibtype: 'inproceedings',
    pages: '01016',
  },
  {
    id: 'zerhouni2025hydrogen',
    title: 'Artificial Intelligence in Hydrogen Energy: A Comprehensive Bibliometric Analysis',
    authors: ['J. Zerhouni', 'M. Hosni', 'I. Medarhri'],
    venue: 'IEEE AI2E 2025',
    details:
      'International Conference for Artificial Intelligence: Applications, Innovation and Ethics, Muscat, Oman, pp. 1–6',
    year: 2025,
    type: 'Conference paper',
    publisher: 'IEEE',
    doi: '10.1109/AI2E64943.2025.10982927',
    tags: ['Hydrogen', 'AI', 'Bibliometrics'],
    bibtype: 'inproceedings',
    pages: '1--6',
  },
];

export const news = [
  { date: '2026', text: 'Book chapter on the spatio-temporal variability of GHI across five inland Moroccan cities accepted for publication.' },
  { date: '2026', text: 'Systematic review on AI & IoT in solar energy published in Springer Proceedings in Mathematics & Statistics.' },
  { date: 'Nov 2025', text: 'Started my PhD in Energy Engineering & Artificial Intelligence at ENSAM Meknès.' },
  { date: '2025', text: 'Two papers on heat transfer fluids for CSP published in E3S Web of Conferences (MSMS2E 2025).' },
  { date: 'Jul 2025', text: 'Graduated as a State Engineer in Mechanical & Energy Engineering from ENSAM Meknès.' },
  { date: '2025', text: 'Paper on AI in hydrogen energy published in IEEE Xplore (AI2E 2025, Muscat, Oman).' },
];

export const education = [
  {
    degree: 'PhD in Energy Engineering & Artificial Intelligence',
    school: 'ENSAM Meknès, Moulay Ismail University',
    place: 'Meknès, Morocco',
    period: '11/2025 → present',
    logo: '/logos/org/ensam-emblem.png',
    points: [
      'Topic: application of artificial intelligence to solar energy. Supervisor: Prof. Mohamed Hosni.',
      'Mathematical, physical, statistical and probabilistic modelling of solar energy systems, coupled with machine learning.',
      'Solar generation forecasting and grid integration.',
    ],
  },
  {
    degree: 'State Engineering Degree in Mechanical & Energy Engineering',
    note: 'Diplôme d’Ingénieur d’État (Master’s level)',
    school: 'ENSAM Meknès, Moulay Ismail University',
    place: 'Meknès, Morocco',
    period: '09/2019 → 07/2025',
    logo: '/logos/org/ensam-emblem.png',
    points: [
      'Final average: 13.81/20. Master’s thesis (PFE): 16.5/20.',
      'Coursework: energy conversion systems, thermal and hydraulic machines, industrial thermal engineering and combustion, energy efficiency and renewable energy, numerical methods and probability, linear programming and statistics, multiphysics modelling and simulation, economics.',
    ],
  },
];

export const experience = [
  {
    title: 'Master’s Thesis Internship (PFE)',
    subtitle: 'Smart Energy and Forecasting: Machine Learning Applications in Solar Industrial Processes',
    org: 'Green Energy Park (GEP), IRESEN',
    place: 'Benguerir, Morocco',
    period: '02/2025 → 08/2025',
    logo: '/logos/org/gep.png',
    logoDark: true,
    points: [
      'Supervisors: Prof. Mohammed Sriti (ENSAM Meknès) and Aabla Yahya (GEP); AI advisor: Prof. Mohamed Hosni.',
      'Bibliometric and literature analysis of SHIP (Solar Heat for Industrial Processes): trends, leading contributions and collaboration networks.',
      'Systematic review of AI applications to concentrated solar power (CSP) plants.',
      'Modelling and forecasting of meteorological and generation time series.',
      'Design of a Streamlit dashboard for weather data exploration and result visualisation.',
    ],
    stack: ['Python', 'Streamlit', 'Time series', 'Bibliometrics'],
  },
  {
    title: 'End-of-Year Project Internship (PFA)',
    subtitle: 'Power Steering System & Predictive Analysis',
    org: 'Innova Qualité International',
    place: 'Casablanca, Morocco',
    period: '07/2024 → 09/2024',
    monogram: 'IQ',
    points: [
      'Literature and kinematic study of hydraulic power steering systems.',
      'Predictive models applied to the production line.',
      'Development of a smart platform for monitoring and decision support.',
    ],
    stack: ['Machine learning', 'Hydraulics', 'Decision support'],
  },
];

type Skill = { name: string; logo?: string; icon?: string };
export const skills: { group: string; items: Skill[] }[] = [
  {
    group: 'Programming',
    items: [
      { name: 'Python', logo: 'python' },
      { name: 'R', logo: 'r' },
      { name: 'C', logo: 'c' },
      { name: 'C++', logo: 'cplusplus' },
      { name: 'Java', logo: 'java' },
      { name: 'SQL', logo: 'mysql' },
      { name: 'MATLAB', logo: 'matlab' },
    ],
  },
  {
    group: 'AI & Data Science',
    items: [
      { name: 'PyTorch', logo: 'pytorch' },
      { name: 'TensorFlow', logo: 'tensorflow' },
      { name: 'Scikit-learn', logo: 'scikitlearn' },
      { name: 'Pandas', logo: 'pandas' },
      { name: 'NumPy', logo: 'numpy' },
      { name: 'SciPy', logo: 'scipy' },
      { name: 'Jupyter', logo: 'jupyter' },
      { name: 'Streamlit', logo: 'streamlit' },
      { name: 'statsmodels', logo: 'statsmodels.png' },
      { name: 'pvlib', logo: 'pvlib.png' },
      { name: 'SPSS', logo: 'spss' },
    ],
  },
  {
    group: 'Simulation & CAD',
    items: [
      { name: 'Ansys Fluent', logo: 'ansys' },
      { name: 'CATIA', logo: 'dassaultsystemes' },
      { name: 'PVsyst', logo: 'pvsyst.png' },
      { name: 'SAM (NREL)', logo: 'nrel.png' },
      { name: 'Thermoptim', icon: 'thermo' },
      { name: 'OSeMOSYS', logo: 'osemosys.png' },
    ],
  },
  {
    group: 'Cloud & Tools',
    items: [
      { name: 'Google Cloud', logo: 'googlecloud' },
      { name: 'Docker', logo: 'docker' },
      { name: 'Git', logo: 'git' },
      { name: 'LaTeX', logo: 'latex' },
      { name: 'Anaconda', logo: 'anaconda' },
    ],
  },
  {
    group: 'Climate data',
    items: [
      { name: 'ERA5 (ECMWF)', logo: 'ecmwf' },
      { name: 'MERRA-2 (NASA)', logo: 'nasa' },
      { name: 'PVGIS-SARAH3', logo: 'europeanunion' },
    ],
  },
];

export const statistics = [
  'Kruskal–Wallis',
  'Dunn post-hoc',
  'Mann–Kendall',
  'Sen’s slope',
  'STL decomposition',
  'Correlation analysis',
];

export const competitive = {
  contests: [
    { name: 'MNPC 2023', short: 'UM6P', logo: '/logos/org/um6p.png', detail: 'Moroccan National Programming Contest (UM6P, Benguerir)', date: 'Feb 2024' },
    { name: 'MNPC 2022', short: 'MNPC', icon: 'trophy', detail: 'Moroccan National Programming Contest', date: 'Oct 2022' },
    { name: 'UPF Coding Challenge', short: 'UPF', logo: '/logos/org/upf.png', detail: 'Engineering Careers Week, 2nd edition (Université Privée de Fès)', date: 'May 2022' },
    { name: 'Bot Programming Competition', short: 'UM6P', logo: '/logos/org/um6p.png', detail: '1st edition, E++ club (UM6P, Benguerir)', date: 'Mar 2022' },
    { name: 'The 100 Days in CodeLand', short: 'IEEE', logo: '/logos/tools/ieee.svg', detail: 'IEEE Student Branch coding challenge' },
  ],
  platforms: [
    { name: 'LeetCode', url: 'https://leetcode.com/u/jaouad_zer/', logo: 'leetcode' },
    { name: 'Codeforces', url: 'https://codeforces.com/profile/JaouadZerhouni', logo: 'codeforces' },
    { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/Sickhead', logo: 'hackerrank', note: '5★ C++' },
    { name: 'Kattis', url: 'https://open.kattis.com/users/jaouad-zerhouni', logo: 'kattis.png' },
  ],
};

export const languages = [
  { name: 'Tarifit', level: 'Native', value: 100 },
  { name: 'Arabic', level: 'Native', value: 100 },
  { name: 'French', level: 'Fluent', value: 85 },
  { name: 'English', level: 'Fluent', value: 85 },
];
