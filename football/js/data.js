const LEAGUES = [
  { id: 'premier-league', name: 'Premier League', country: 'Angleterre', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', color: '#3d195b', accent: '#00d4ff' },
  { id: 'la-liga', name: 'La Liga', country: 'Espagne', flag: '🇪🇸', color: '#ef233c', accent: '#ffd600' },
  { id: 'bundesliga', name: 'Bundesliga', country: 'Allemagne', flag: '🇩🇪', color: '#d62828', accent: '#f77f00' },
  { id: 'serie-a', name: 'Serie A', country: 'Italie', flag: '🇮🇹', color: '#003087', accent: '#00c0ff' },
  { id: 'ligue-1', name: 'Ligue 1', country: 'France', flag: '🇫🇷', color: '#00265a', accent: '#ff006e' },
  { id: 'eredivisie', name: 'Eredivisie', country: 'Pays-Bas', flag: '🇳🇱', color: '#ff6b00', accent: '#ffffff' },
  { id: 'primeira-liga', name: 'Primeira Liga', country: 'Portugal', flag: '🇵🇹', color: '#006600', accent: '#ffd600' },
  { id: 'super-lig', name: 'Süper Lig', country: 'Turquie', flag: '🇹🇷', color: '#e30a17', accent: '#ffffff' },
  { id: 'mls', name: 'MLS', country: 'États-Unis', flag: '🇺🇸', color: '#1a2f5a', accent: '#39ff14' },
  { id: 'brasileirao', name: 'Brasileirão', country: 'Brésil', flag: '🇧🇷', color: '#009c3b', accent: '#ffdf00' },
  { id: 'primera-division', name: 'Primera División', country: 'Argentine', flag: '🇦🇷', color: '#74acdf', accent: '#ffffff' },
  { id: 'saudi-pro', name: 'Saudi Pro League', country: 'Arabie Saoudite', flag: '🇸🇦', color: '#006c35', accent: '#ffd700' },
  { id: 'j1-league', name: 'J1 League', country: 'Japon', flag: '🇯🇵', color: '#1a3a8f', accent: '#ff006e' },
  { id: 'scottish-prem', name: 'Scottish Premiership', country: 'Écosse', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', color: '#003060', accent: '#ffd600' },
  { id: 'belgian-pro', name: 'Belgian Pro League', country: 'Belgique', flag: '🇧🇪', color: '#000000', accent: '#fdda25' },
];

const TEAMS = [
  // ===== PREMIER LEAGUE =====
  {
    id: 'manchester-city', name: 'Manchester City', shortName: 'Man City', league: 'premier-league',
    city: 'Manchester', founded: 1880, stadium: 'Etihad Stadium', capacity: 53400,
    colors: ['#6CABDD', '#1C2C5B'], logo: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
    website: 'https://www.mancity.com',
    history: 'Fondé en 1880 sous le nom St. Mark\'s (West Gorton), Manchester City est devenu l\'un des clubs les plus titrés d\'Angleterre. Racheté par Abu Dhabi United Group en 2008, le club a connu une transformation spectaculaire sous Pep Guardiola depuis 2016. Quintuple champion d\'Angleterre consécutif (2021-2025), vainqueur de la Ligue des Champions en 2023.',
    manager: { name: 'Pep Guardiola', since: 2016, nationality: '🇪🇸' },
    trophies: [
      { name: 'Premier League', count: 10 }, { name: 'Ligue des Champions', count: 1 },
      { name: 'FA Cup', count: 7 }, { name: 'Coupe de la Ligue', count: 9 },
      { name: 'Community Shield', count: 7 }
    ],
    players: [
      { name: 'Erling Haaland', position: 'Attaquant', number: 9, nationality: '🇳🇴' },
      { name: 'Kevin De Bruyne', position: 'Milieu', number: 17, nationality: '🇧🇪' },
      { name: 'Phil Foden', position: 'Milieu', number: 47, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Rodri', position: 'Milieu', number: 16, nationality: '🇪🇸' },
      { name: 'Ederson', position: 'Gardien', number: 31, nationality: '🇧🇷' },
      { name: 'Ruben Dias', position: 'Défenseur', number: 3, nationality: '🇵🇹' },
    ],
    standing: { pos: 1, played: 34, won: 25, drawn: 6, lost: 3, gf: 88, ga: 34, pts: 81 },
    news: [
      { title: 'Haaland bat le record de buts en Premier League', date: '2026-05-15' },
      { title: 'City en finale de Ligue des Champions', date: '2026-05-08' },
      { title: 'Extension de contrat pour Phil Foden', date: '2026-04-20' },
    ]
  },
  {
    id: 'arsenal', name: 'Arsenal', shortName: 'Arsenal', league: 'premier-league',
    city: 'Londres', founded: 1886, stadium: 'Emirates Stadium', capacity: 60704,
    colors: ['#EF0107', '#023474'], logo: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
    website: 'https://www.arsenal.com',
    history: 'Fondé en 1886 à Woolwich, Arsenal est le club le plus titré de l\'histoire de la FA Cup avec 14 victoires. Les "Invincibles" de 2003-04 restent invaincus en championnat. Sous Mikel Arteta, Arsenal retrouve les sommets de la Premier League.',
    manager: { name: 'Mikel Arteta', since: 2019, nationality: '🇪🇸' },
    trophies: [
      { name: 'First Division / Premier League', count: 13 }, { name: 'FA Cup', count: 14 },
      { name: 'Coupe de la Ligue', count: 2 }, { name: 'Coupe d\'Europe des Vainqueurs', count: 1 }
    ],
    players: [
      { name: 'Bukayo Saka', position: 'Ailier', number: 7, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Martin Ødegaard', position: 'Milieu', number: 8, nationality: '🇳🇴' },
      { name: 'Gabriel Martinelli', position: 'Ailier', number: 11, nationality: '🇧🇷' },
      { name: 'William Saliba', position: 'Défenseur', number: 12, nationality: '🇫🇷' },
      { name: 'David Raya', position: 'Gardien', number: 22, nationality: '🇪🇸' },
    ],
    standing: { pos: 2, played: 34, won: 23, drawn: 7, lost: 4, gf: 79, ga: 38, pts: 76 },
    news: [
      { title: 'Saka prolonge jusqu\'en 2030', date: '2026-05-10' },
      { title: 'Arsenal en lice pour le titre', date: '2026-05-05' },
    ]
  },
  {
    id: 'liverpool', name: 'Liverpool FC', shortName: 'Liverpool', league: 'premier-league',
    city: 'Liverpool', founded: 1892, stadium: 'Anfield', capacity: 61000,
    colors: ['#C8102E', '#00B2A9'], logo: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',
    website: 'https://www.liverpoolfc.com',
    history: 'Fondé en 1892, Liverpool est l\'un des clubs les plus titrés d\'Angleterre avec 19 titres de champion. 6 fois vainqueur de la Ligue des Champions. La période Klopp (2015-2024) a été l\'une des plus glorieuses de l\'histoire du club.',
    manager: { name: 'Arne Slot', since: 2024, nationality: '🇳🇱' },
    trophies: [
      { name: 'First Division / Premier League', count: 19 }, { name: 'Ligue des Champions / C1', count: 6 },
      { name: 'FA Cup', count: 8 }, { name: 'Coupe de la Ligue', count: 10 }
    ],
    players: [
      { name: 'Mohamed Salah', position: 'Ailier', number: 11, nationality: '🇪🇬' },
      { name: 'Virgil van Dijk', position: 'Défenseur', number: 4, nationality: '🇳🇱' },
      { name: 'Trent Alexander-Arnold', position: 'Défenseur', number: 66, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Darwin Núñez', position: 'Attaquant', number: 9, nationality: '🇺🇾' },
      { name: 'Alisson Becker', position: 'Gardien', number: 1, nationality: '🇧🇷' },
    ],
    standing: { pos: 3, played: 34, won: 22, drawn: 6, lost: 6, gf: 74, ga: 42, pts: 72 },
    news: [
      { title: 'Salah : record de buts en PL pour un joueur étranger', date: '2026-05-12' },
      { title: 'Slot renouvelle pour 3 ans', date: '2026-04-28' },
    ]
  },
  {
    id: 'chelsea', name: 'Chelsea FC', shortName: 'Chelsea', league: 'premier-league',
    city: 'Londres', founded: 1905, stadium: 'Stamford Bridge', capacity: 40341,
    colors: ['#034694', '#DBA111'], logo: 'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',
    website: 'https://www.chelseafc.com',
    history: 'Fondé en 1905, Chelsea a connu sa renaissance sous Roman Abramovich à partir de 2003. 2 Ligues des Champions (2012, 2021), 6 titres de champion. Depuis le rachat par Todd Boehly en 2022, le club investit massivement dans le recrutement.',
    manager: { name: 'Enzo Maresca', since: 2024, nationality: '🇮🇹' },
    trophies: [
      { name: 'Premier League', count: 6 }, { name: 'Ligue des Champions', count: 2 },
      { name: 'FA Cup', count: 8 }, { name: 'Europa League', count: 2 }
    ],
    players: [
      { name: 'Cole Palmer', position: 'Milieu', number: 20, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Nicolas Jackson', position: 'Attaquant', number: 15, nationality: '🇸🇳' },
      { name: 'Enzo Fernández', position: 'Milieu', number: 8, nationality: '🇦🇷' },
      { name: 'Reece James', position: 'Défenseur', number: 24, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Robert Sánchez', position: 'Gardien', number: 1, nationality: '🇪🇸' },
    ],
    standing: { pos: 4, played: 34, won: 19, drawn: 8, lost: 7, gf: 72, ga: 52, pts: 65 },
    news: [
      { title: 'Palmer désigné joueur de l\'année', date: '2026-05-11' },
      { title: 'Chelsea finalise le recrutement d\'été', date: '2026-05-01' },
    ]
  },
  {
    id: 'tottenham', name: 'Tottenham Hotspur', shortName: 'Spurs', league: 'premier-league',
    city: 'Londres', founded: 1882, stadium: 'Tottenham Hotspur Stadium', capacity: 62850,
    colors: ['#132257', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg',
    website: 'https://www.tottenhamhotspur.com',
    history: 'Fondé en 1882, Tottenham est le premier club du XXe siècle à réaliser le doublé (1961). Les Spurs n\'ont jamais remporté la Premier League mais ont atteint la finale de Ligue des Champions en 2019.',
    manager: { name: 'Ange Postecoglou', since: 2023, nationality: '🇦🇺' },
    trophies: [
      { name: 'First Division', count: 2 }, { name: 'FA Cup', count: 8 },
      { name: 'Coupe de la Ligue', count: 4 }, { name: 'Coupe UEFA', count: 2 }
    ],
    players: [
      { name: 'Son Heung-min', position: 'Ailier', number: 7, nationality: '🇰🇷' },
      { name: 'James Maddison', position: 'Milieu', number: 10, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Brennan Johnson', position: 'Ailier', number: 22, nationality: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
      { name: 'Guglielmo Vicario', position: 'Gardien', number: 1, nationality: '🇮🇹' },
    ],
    standing: { pos: 5, played: 34, won: 17, drawn: 6, lost: 11, gf: 65, ga: 55, pts: 57 },
    news: [{ title: 'Spurs qualifiés pour l\'Europa League', date: '2026-05-09' }]
  },
  {
    id: 'manchester-united', name: 'Manchester United', shortName: 'Man Utd', league: 'premier-league',
    city: 'Manchester', founded: 1878, stadium: 'Old Trafford', capacity: 74310,
    colors: ['#DA291C', '#FBE122'], logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg',
    website: 'https://www.manutd.com',
    history: 'Fondé en 1878, Manchester United est le club anglais le plus titré avec 20 championnats. L\'ère Sir Alex Ferguson (1986-2013) reste la plus dominante de l\'histoire du football anglais. 3 fois vainqueur de la Ligue des Champions.',
    manager: { name: 'Ruben Amorim', since: 2024, nationality: '🇵🇹' },
    trophies: [
      { name: 'First Division / Premier League', count: 20 }, { name: 'Ligue des Champions / C1', count: 3 },
      { name: 'FA Cup', count: 13 }, { name: 'Europa League', count: 1 }
    ],
    players: [
      { name: 'Rasmus Højlund', position: 'Attaquant', number: 11, nationality: '🇩🇰' },
      { name: 'Bruno Fernandes', position: 'Milieu', number: 8, nationality: '🇵🇹' },
      { name: 'Marcus Rashford', position: 'Ailier', number: 10, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'André Onana', position: 'Gardien', number: 24, nationality: '🇨🇲' },
    ],
    standing: { pos: 8, played: 34, won: 14, drawn: 7, lost: 13, gf: 48, ga: 56, pts: 49 },
    news: [{ title: 'Amorim annonce une révolution tactique', date: '2026-04-30' }]
  },
  {
    id: 'newcastle', name: 'Newcastle United', shortName: 'Newcastle', league: 'premier-league',
    city: 'Newcastle', founded: 1892, stadium: 'St. James\' Park', capacity: 52305,
    colors: ['#241F20', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg',
    website: 'https://www.nufc.co.uk',
    history: 'Fondé en 1892, Newcastle est l\'un des clubs historiques d\'Angleterre. Racheté par le Public Investment Fund saoudien en 2021, le club ambitionne de devenir une puissance européenne.',
    manager: { name: 'Eddie Howe', since: 2021, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    trophies: [
      { name: 'First Division', count: 4 }, { name: 'FA Cup', count: 6 }
    ],
    players: [
      { name: 'Alexander Isak', position: 'Attaquant', number: 14, nationality: '🇸🇪' },
      { name: 'Bruno Guimarães', position: 'Milieu', number: 39, nationality: '🇧🇷' },
      { name: 'Nick Pope', position: 'Gardien', number: 22, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    ],
    standing: { pos: 6, played: 34, won: 16, drawn: 8, lost: 10, gf: 62, ga: 50, pts: 56 },
    news: [{ title: 'Isak meilleur buteur des Magpies', date: '2026-05-03' }]
  },
  {
    id: 'aston-villa', name: 'Aston Villa', shortName: 'Villa', league: 'premier-league',
    city: 'Birmingham', founded: 1874, stadium: 'Villa Park', capacity: 42785,
    colors: ['#95BFE5', '#770022'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/f9/Aston_Villa_FC_crest_%282016%29.svg',
    website: 'https://www.avfc.co.uk',
    history: 'Fondé en 1874, Aston Villa est l\'un des clubs fondateurs de la Football League. Champion d\'Europe en 1982, Villa a retrouvé le top 4 sous Unai Emery et vise régulièrement la Ligue des Champions.',
    manager: { name: 'Unai Emery', since: 2022, nationality: '🇪🇸' },
    trophies: [
      { name: 'First Division', count: 7 }, { name: 'Ligue des Champions', count: 1 },
      { name: 'FA Cup', count: 7 }, { name: 'Coupe de la Ligue', count: 5 }
    ],
    players: [
      { name: 'Ollie Watkins', position: 'Attaquant', number: 11, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Emiliano Martínez', position: 'Gardien', number: 1, nationality: '🇦🇷' },
      { name: 'Leon Bailey', position: 'Ailier', number: 31, nationality: '🇯🇲' },
    ],
    standing: { pos: 7, played: 34, won: 15, drawn: 7, lost: 12, gf: 60, ga: 53, pts: 52 },
    news: [{ title: 'Villa en quarts de finale de Champions League', date: '2026-04-15' }]
  },
  {
    id: 'west-ham', name: 'West Ham United', shortName: 'West Ham', league: 'premier-league',
    city: 'Londres', founded: 1895, stadium: 'London Stadium', capacity: 62500,
    colors: ['#7A263A', '#1BB1E7'], logo: 'https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg',
    website: 'https://www.whufc.com',
    history: 'Fondé en 1895, West Ham a formé de nombreux internationaux anglais. Les Hammers ont remporté la Coupe d\'Europe des Vainqueurs de Coupe en 1965 et l\'UEFA Conference League en 2023.',
    manager: { name: 'Julen Lopetegui', since: 2024, nationality: '🇪🇸' },
    trophies: [
      { name: 'FA Cup', count: 3 }, { name: 'Conference League', count: 1 },
      { name: 'Intertoto Cup', count: 1 }
    ],
    players: [
      { name: 'Mohammed Kudus', position: 'Milieu', number: 14, nationality: '🇬🇭' },
      { name: 'Jarrod Bowen', position: 'Ailier', number: 20, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    ],
    standing: { pos: 14, played: 34, won: 10, drawn: 9, lost: 15, gf: 44, ga: 62, pts: 39 },
    news: [{ title: 'West Ham cherche un attaquant en janvier', date: '2026-04-10' }]
  },
  {
    id: 'brighton', name: 'Brighton & Hove Albion', shortName: 'Brighton', league: 'premier-league',
    city: 'Brighton', founded: 1901, stadium: 'Amex Stadium', capacity: 31800,
    colors: ['#0057B8', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg',
    website: 'https://www.brightonandhovealbion.com',
    history: 'Fondé en 1901, Brighton est devenu l\'un des clubs les plus innovants d\'Angleterre grâce à l\'utilisation des data et de l\'analyse. Sous Roberto De Zerbi puis Fabian Hürzeler, les Seagulls visent l\'Europe.',
    manager: { name: 'Fabian Hürzeler', since: 2024, nationality: '🇩🇪' },
    trophies: [{ name: 'Championship', count: 1 }],
    players: [
      { name: 'Kaoru Mitoma', position: 'Ailier', number: 22, nationality: '🇯🇵' },
      { name: 'Evan Ferguson', position: 'Attaquant', number: 28, nationality: '🇮🇪' },
    ],
    standing: { pos: 9, played: 34, won: 13, drawn: 8, lost: 13, gf: 54, ga: 54, pts: 47 },
    news: [{ title: 'Brighton confirmé en Europa League', date: '2026-05-02' }]
  },

  // ===== LA LIGA =====
  {
    id: 'real-madrid', name: 'Real Madrid', shortName: 'Real Madrid', league: 'la-liga',
    city: 'Madrid', founded: 1902, stadium: 'Santiago Bernabéu', capacity: 81044,
    colors: ['#FFFFFF', '#00529F'], logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',
    website: 'https://www.realmadrid.com',
    history: 'Fondé en 1902, le Real Madrid est le club le plus titré de l\'histoire de la Ligue des Champions avec 15 victoires. "La Casa Blanca" a remporté 35 titres de champion d\'Espagne. Surnommé "le meilleur club du XXe siècle" par la FIFA.',
    manager: { name: 'Carlo Ancelotti', since: 2021, nationality: '🇮🇹' },
    trophies: [
      { name: 'La Liga', count: 35 }, { name: 'Ligue des Champions', count: 15 },
      { name: 'Copa del Rey', count: 20 }, { name: 'Coupe du monde des clubs', count: 8 }
    ],
    players: [
      { name: 'Kylian Mbappé', position: 'Attaquant', number: 9, nationality: '🇫🇷' },
      { name: 'Vinícius Júnior', position: 'Ailier', number: 7, nationality: '🇧🇷' },
      { name: 'Jude Bellingham', position: 'Milieu', number: 5, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Thibaut Courtois', position: 'Gardien', number: 1, nationality: '🇧🇪' },
      { name: 'Luka Modrić', position: 'Milieu', number: 10, nationality: '🇭🇷' },
    ],
    standing: { pos: 1, played: 34, won: 27, drawn: 4, lost: 3, gf: 95, ga: 35, pts: 85 },
    news: [
      { title: 'Mbappé meilleur buteur de La Liga', date: '2026-05-14' },
      { title: 'Le Bernabéu rénovation terminée', date: '2026-05-01' },
    ]
  },
  {
    id: 'barcelona', name: 'FC Barcelona', shortName: 'Barça', league: 'la-liga',
    city: 'Barcelone', founded: 1899, stadium: 'Spotify Camp Nou', capacity: 99354,
    colors: ['#A50044', '#004D98'], logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
    website: 'https://www.fcbarcelona.com',
    history: 'Fondé en 1899, le FC Barcelona est plus qu\'un club ("Més que un club"). 27 titres de champion d\'Espagne, 5 Ligues des Champions. La période Guardiola (2008-2012) avec le tridente Messi-Xavi-Iniesta est considérée comme l\'une des plus grandes équipes de tous les temps.',
    manager: { name: 'Hansi Flick', since: 2024, nationality: '🇩🇪' },
    trophies: [
      { name: 'La Liga', count: 27 }, { name: 'Ligue des Champions', count: 5 },
      { name: 'Copa del Rey', count: 31 }
    ],
    players: [
      { name: 'Lamine Yamal', position: 'Ailier', number: 19, nationality: '🇪🇸' },
      { name: 'Pedri', position: 'Milieu', number: 8, nationality: '🇪🇸' },
      { name: 'Robert Lewandowski', position: 'Attaquant', number: 9, nationality: '🇵🇱' },
      { name: 'Marc-André ter Stegen', position: 'Gardien', number: 1, nationality: '🇩🇪' },
      { name: 'Gavi', position: 'Milieu', number: 6, nationality: '🇪🇸' },
    ],
    standing: { pos: 2, played: 34, won: 24, drawn: 5, lost: 5, gf: 85, ga: 40, pts: 77 },
    news: [
      { title: 'Yamal élu meilleur jeune d\'Europe', date: '2026-05-10' },
      { title: 'Flick prolonge jusqu\'en 2027', date: '2026-04-25' },
    ]
  },
  {
    id: 'atletico-madrid', name: 'Atlético de Madrid', shortName: 'Atlético', league: 'la-liga',
    city: 'Madrid', founded: 1903, stadium: 'Riyadh Air Metropolitano', capacity: 68000,
    colors: ['#CE3524', '#272E61'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg',
    website: 'https://www.atleticodemadrid.com',
    history: 'Fondé en 1903, l\'Atlético de Madrid est la troisième force du football espagnol. 11 fois champion d\'Espagne, finaliste de la Ligue des Champions en 2014 et 2016. Simeone entraîneur depuis 2011 incarne le style "cholismo" défensif et combatif.',
    manager: { name: 'Diego Simeone', since: 2011, nationality: '🇦🇷' },
    trophies: [
      { name: 'La Liga', count: 11 }, { name: 'Copa del Rey', count: 10 },
      { name: 'Europa League', count: 3 }, { name: 'Supercoupe UEFA', count: 3 }
    ],
    players: [
      { name: 'Antoine Griezmann', position: 'Attaquant', number: 7, nationality: '🇫🇷' },
      { name: 'Jan Oblak', position: 'Gardien', number: 13, nationality: '🇸🇮' },
      { name: 'Álvaro Morata', position: 'Attaquant', number: 9, nationality: '🇪🇸' },
    ],
    standing: { pos: 3, played: 34, won: 22, drawn: 6, lost: 6, gf: 65, ga: 35, pts: 72 },
    news: [{ title: 'Griezmann dépasse les 200 buts avec l\'Atlético', date: '2026-05-07' }]
  },
  {
    id: 'real-sociedad', name: 'Real Sociedad', shortName: 'Real Sociedad', league: 'la-liga',
    city: 'San Sebastián', founded: 1909, stadium: 'Reale Arena', capacity: 39500,
    colors: ['#003DA5', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/f1/Real_Sociedad_logo.svg',
    website: 'https://www.realsociedad.eus',
    history: 'Fondé en 1909, la Real Sociedad est le club basque de San Sebastián. Champion d\'Espagne en 1981 et 1982. Le club est connu pour sa formation de qualité et sa fidélité aux joueurs basques.',
    manager: { name: 'Imanol Alguacil', since: 2018, nationality: '🇪🇸' },
    trophies: [{ name: 'La Liga', count: 2 }, { name: 'Copa del Rey', count: 3 }],
    players: [
      { name: 'Mikel Oyarzabal', position: 'Attaquant', number: 10, nationality: '🇪🇸' },
      { name: 'David Silva', position: 'Milieu', number: 21, nationality: '🇪🇸' },
    ],
    standing: { pos: 4, played: 34, won: 18, drawn: 8, lost: 8, gf: 58, ga: 42, pts: 62 },
    news: [{ title: 'Sociedad en demi-finale de Copa del Rey', date: '2026-04-18' }]
  },
  {
    id: 'sevilla', name: 'Sevilla FC', shortName: 'Séville', league: 'la-liga',
    city: 'Séville', founded: 1890, stadium: 'Ramón Sánchez-Pizjuán', capacity: 43883,
    colors: ['#FFFFFF', '#D70228'], logo: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg',
    website: 'https://www.sevillafc.es',
    history: 'Fondé en 1890, le Sevilla FC est le club le plus titré de l\'histoire de l\'UEFA Cup / Europa League avec 7 victoires. Spécialiste des coupes d\'Europe.',
    manager: { name: 'Quique Sánchez Flores', since: 2025, nationality: '🇪🇸' },
    trophies: [
      { name: 'La Liga', count: 1 }, { name: 'Europa League / UEFA Cup', count: 7 },
      { name: 'Copa del Rey', count: 5 }
    ],
    players: [
      { name: 'Youssef En-Nesyri', position: 'Attaquant', number: 15, nationality: '🇲🇦' },
      { name: 'Ivan Rakitić', position: 'Milieu', number: 10, nationality: '🇭🇷' },
    ],
    standing: { pos: 8, played: 34, won: 14, drawn: 7, lost: 13, gf: 52, ga: 55, pts: 49 },
    news: [{ title: 'Séville en Europa League pour la 8e fois', date: '2026-05-04' }]
  },
  {
    id: 'villarreal', name: 'Villarreal CF', shortName: 'Villarreal', league: 'la-liga',
    city: 'Villarreal', founded: 1923, stadium: 'Estadio de la Cerámica', capacity: 23500,
    colors: ['#FFCC00', '#003399'], logo: 'https://upload.wikimedia.org/wikipedia/en/b/b9/Villarreal_CF_Logo.svg',
    website: 'https://www.villarrealcf.es',
    history: 'Le "Sous-marin jaune" fondé en 1923 est l\'une des belles histoires du football espagnol. Vainqueur de l\'Europa League en 2021 sous Unai Emery.',
    manager: { name: 'Marcelino', since: 2025, nationality: '🇪🇸' },
    trophies: [{ name: 'Europa League', count: 1 }],
    players: [
      { name: 'Yerlan Azhimov', position: 'Attaquant', number: 9, nationality: '🇰🇿' },
    ],
    standing: { pos: 6, played: 34, won: 15, drawn: 9, lost: 10, gf: 55, ga: 46, pts: 54 },
    news: [{ title: 'Villarreal confirme sa 6e place', date: '2026-05-05' }]
  },

  // ===== BUNDESLIGA =====
  {
    id: 'bayer-leverkusen', name: 'Bayer 04 Leverkusen', shortName: 'Leverkusen', league: 'bundesliga',
    city: 'Leverkusen', founded: 1904, stadium: 'BayArena', capacity: 30210,
    colors: ['#E32221', '#000000'], logo: 'https://upload.wikimedia.org/wikipedia/en/5/59/Bayer_04_Leverkusen_logo.svg',
    website: 'https://www.bayer04.de',
    history: 'Fondé en 1904 comme équipe d\'une pharmacie Bayer, Leverkusen a longtemps été surnommé "Neverkusen" pour ses défaites en finale. En 2023-24, sous Xabi Alonso, le club réalise un triplé historique inédit en restant invaincu en Bundesliga.',
    manager: { name: 'Xabi Alonso', since: 2022, nationality: '🇪🇸' },
    trophies: [
      { name: 'Bundesliga', count: 1 }, { name: 'DFB-Pokal', count: 1 },
      { name: 'Europa League', count: 1 }
    ],
    players: [
      { name: 'Granit Xhaka', position: 'Milieu', number: 34, nationality: '🇨🇭' },
      { name: 'Florian Wirtz', position: 'Milieu', number: 10, nationality: '🇩🇪' },
      { name: 'Victor Boniface', position: 'Attaquant', number: 9, nationality: '🇳🇬' },
      { name: 'Lukáš Hrádecký', position: 'Gardien', number: 1, nationality: '🇫🇮' },
    ],
    standing: { pos: 1, played: 32, won: 24, drawn: 5, lost: 3, gf: 82, ga: 36, pts: 77 },
    news: [
      { title: 'Wirtz prolonge jusqu\'en 2028', date: '2026-04-20' },
      { title: 'Leverkusen champion d\'Allemagne', date: '2026-05-08' },
    ]
  },
  {
    id: 'bayern-munich', name: 'FC Bayern München', shortName: 'Bayern', league: 'bundesliga',
    city: 'Munich', founded: 1900, stadium: 'Allianz Arena', capacity: 75024,
    colors: ['#DC052D', '#0066B2'], logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%E2%80%932017%29.svg',
    website: 'https://www.fcbayern.com',
    history: 'Fondé en 1900, le Bayern Munich est le club allemand le plus titré avec 33 championnats de Bundesliga et 6 Ligues des Champions. La période Guardiola (2013-2016) a marqué le football européen avec un jeu de possession révolutionnaire.',
    manager: { name: 'Vincent Kompany', since: 2024, nationality: '🇧🇪' },
    trophies: [
      { name: 'Bundesliga', count: 33 }, { name: 'Ligue des Champions / C1', count: 6 },
      { name: 'DFB-Pokal', count: 20 }, { name: 'Coupe du monde des clubs', count: 2 }
    ],
    players: [
      { name: 'Harry Kane', position: 'Attaquant', number: 9, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      { name: 'Jamal Musiala', position: 'Milieu', number: 42, nationality: '🇩🇪' },
      { name: 'Leroy Sané', position: 'Ailier', number: 10, nationality: '🇩🇪' },
      { name: 'Manuel Neuer', position: 'Gardien', number: 1, nationality: '🇩🇪' },
    ],
    standing: { pos: 2, played: 32, won: 22, drawn: 4, lost: 6, gf: 88, ga: 42, pts: 70 },
    news: [
      { title: 'Kane dépasse les 40 buts cette saison', date: '2026-05-11' },
      { title: 'Bayern finaliste DFB-Pokal', date: '2026-04-30' },
    ]
  },
  {
    id: 'borussia-dortmund', name: 'Borussia Dortmund', shortName: 'Dortmund', league: 'bundesliga',
    city: 'Dortmund', founded: 1909, stadium: 'Signal Iduna Park', capacity: 81365,
    colors: ['#FDE100', '#000000'], logo: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg',
    website: 'https://www.bvb.de',
    history: 'Fondé en 1909, le BVB est le deuxième club le plus populaire d\'Allemagne. Le Signal Iduna Park avec son Mur Jaune est le stade le plus emblématique de Bundesliga. Vainqueur de la Ligue des Champions en 1997 et finaliste en 2013 et 2024.',
    manager: { name: 'Niko Kovač', since: 2025, nationality: '🇭🇷' },
    trophies: [
      { name: 'Bundesliga', count: 8 }, { name: 'Ligue des Champions', count: 1 },
      { name: 'DFB-Pokal', count: 5 }
    ],
    players: [
      { name: 'Donyell Malen', position: 'Ailier', number: 21, nationality: '🇳🇱' },
      { name: 'Niklas Süle', position: 'Défenseur', number: 25, nationality: '🇩🇪' },
      { name: 'Gregor Kobel', position: 'Gardien', number: 1, nationality: '🇨🇭' },
    ],
    standing: { pos: 4, played: 32, won: 17, drawn: 6, lost: 9, gf: 62, ga: 48, pts: 57 },
    news: [{ title: 'BVB se qualifie pour la Ligue des Champions', date: '2026-05-06' }]
  },
  {
    id: 'rb-leipzig', name: 'RB Leipzig', shortName: 'Leipzig', league: 'bundesliga',
    city: 'Leipzig', founded: 2009, stadium: 'Red Bull Arena', capacity: 47069,
    colors: ['#DD0741', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg',
    website: 'https://www.rbleipzig.com',
    history: 'Fondé en 2009, le RB Leipzig est l\'un des clubs à la progression la plus rapide d\'Europe grâce au soutien de Red Bull. Champion d\'Allemagne jamais encore, mais régulièrement en Ligue des Champions et vainqueur de la Coupe d\'Allemagne.',
    manager: { name: 'Marco Rose', since: 2025, nationality: '🇩🇪' },
    trophies: [{ name: 'DFB-Pokal', count: 1 }],
    players: [
      { name: 'Lois Openda', position: 'Attaquant', number: 9, nationality: '🇧🇪' },
      { name: 'Xavi Simons', position: 'Milieu', number: 10, nationality: '🇳🇱' },
    ],
    standing: { pos: 3, played: 32, won: 18, drawn: 5, lost: 9, gf: 68, ga: 52, pts: 59 },
    news: [{ title: 'Leipzig en demi-finale de Champions League', date: '2026-04-22' }]
  },
  {
    id: 'borussia-mgladbach', name: 'Borussia Mönchengladbach', shortName: 'Gladbach', league: 'bundesliga',
    city: 'Mönchengladbach', founded: 1900, stadium: 'Borussia-Park', capacity: 54042,
    colors: ['#000000', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Borussia_M%C3%B6nchengladbach_logo.svg',
    website: 'https://www.borussia.de',
    history: 'Fondé en 1900, Borussia Mönchengladbach est une institution du football allemand. 5 fois champion d\'Allemagne dans les années 70, les "Poulains" ont une grande tradition européenne.',
    manager: { name: 'Gerardo Seoane', since: 2024, nationality: '🇨🇭' },
    trophies: [{ name: 'Bundesliga', count: 5 }, { name: 'DFB-Pokal', count: 3 }],
    players: [
      { name: 'Jonas Hofmann', position: 'Milieu', number: 23, nationality: '🇩🇪' },
    ],
    standing: { pos: 7, played: 32, won: 13, drawn: 8, lost: 11, gf: 50, ga: 50, pts: 47 },
    news: [{ title: 'Gladbach confirme sa place européenne', date: '2026-05-01' }]
  },

  // ===== SERIE A =====
  {
    id: 'inter-milan', name: 'FC Internazionale Milano', shortName: 'Inter', league: 'serie-a',
    city: 'Milan', founded: 1908, stadium: 'San Siro', capacity: 80018,
    colors: ['#0068A8', '#000000'], logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg',
    website: 'https://www.inter.it',
    history: 'Fondé en 1908, l\'Inter est l\'un des trois clubs italiens à n\'avoir jamais été relégué. 20 fois champion d\'Italie, 3 fois vainqueur de la Ligue des Champions. Le Triplé de 2010 sous Mourinho reste le point culminant de l\'histoire du club.',
    manager: { name: 'Simone Inzaghi', since: 2021, nationality: '🇮🇹' },
    trophies: [
      { name: 'Serie A', count: 20 }, { name: 'Ligue des Champions / C1', count: 3 },
      { name: 'Coppa Italia', count: 9 }
    ],
    players: [
      { name: 'Lautaro Martínez', position: 'Attaquant', number: 10, nationality: '🇦🇷' },
      { name: 'Marcus Thuram', position: 'Attaquant', number: 9, nationality: '🇫🇷' },
      { name: 'Nicolò Barella', position: 'Milieu', number: 23, nationality: '🇮🇹' },
      { name: 'Yann Sommer', position: 'Gardien', number: 1, nationality: '🇨🇭' },
    ],
    standing: { pos: 1, played: 34, won: 26, drawn: 5, lost: 3, gf: 82, ga: 30, pts: 83 },
    news: [
      { title: 'Inter champion d\'Italie pour la 21e fois', date: '2026-05-10' },
      { title: 'Lautaro bat le record de buts de Ronaldo', date: '2026-04-28' },
    ]
  },
  {
    id: 'juventus', name: 'Juventus FC', shortName: 'Juventus', league: 'serie-a',
    city: 'Turin', founded: 1897, stadium: 'Allianz Stadium', capacity: 41507,
    colors: ['#000000', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Juventus_FC_2017_logo.svg',
    website: 'https://www.juventus.com',
    history: 'Fondée en 1897, la Juventus est le club le plus titré d\'Italie avec 36 Scudetti. "La Vieille Dame" a remporté 2 Ligues des Champions et est connue pour sa défense légendaire (le "catenaccio"). La période Pirlo (2012-2020) est l\'une des plus dominantes avec 9 championnats consécutifs.',
    manager: { name: 'Thiago Motta', since: 2024, nationality: '🇧🇷' },
    trophies: [
      { name: 'Serie A / Division Nationale', count: 36 }, { name: 'Ligue des Champions / C1', count: 2 },
      { name: 'Coppa Italia', count: 15 }
    ],
    players: [
      { name: 'Dušan Vlahović', position: 'Attaquant', number: 9, nationality: '🇷🇸' },
      { name: 'Federico Chiesa', position: 'Ailier', number: 7, nationality: '🇮🇹' },
      { name: 'Wojciech Szczęsny', position: 'Gardien', number: 1, nationality: '🇵🇱' },
    ],
    standing: { pos: 3, played: 34, won: 19, drawn: 8, lost: 7, gf: 58, ga: 36, pts: 65 },
    news: [{ title: 'Thiago Motta construit une nouvelle Juventus', date: '2026-05-02' }]
  },
  {
    id: 'ac-milan', name: 'AC Milan', shortName: 'Milan', league: 'serie-a',
    city: 'Milan', founded: 1899, stadium: 'San Siro', capacity: 80018,
    colors: ['#FB090B', '#000000'], logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg',
    website: 'https://www.acmilan.com',
    history: 'Fondé en 1899, l\'AC Milan est le deuxième club le plus titré d\'Europe en Ligue des Champions avec 7 victoires. 19 fois champion d\'Italie. La période Van Basten-Gullit-Rijkaard (1988-1994) est considérée comme l\'une des grandes dynasties du football mondial.',
    manager: { name: 'Paulo Fonseca', since: 2024, nationality: '🇵🇹' },
    trophies: [
      { name: 'Serie A', count: 19 }, { name: 'Ligue des Champions / C1', count: 7 },
      { name: 'Coppa Italia', count: 5 }
    ],
    players: [
      { name: 'Rafael Leão', position: 'Ailier', number: 10, nationality: '🇵🇹' },
      { name: 'Theo Hernández', position: 'Défenseur', number: 19, nationality: '🇫🇷' },
      { name: 'Mike Maignan', position: 'Gardien', number: 16, nationality: '🇫🇷' },
    ],
    standing: { pos: 4, played: 34, won: 18, drawn: 6, lost: 10, gf: 62, ga: 44, pts: 60 },
    news: [{ title: 'Leão signe une prolongation historique', date: '2026-04-15' }]
  },
  {
    id: 'napoli', name: 'SSC Napoli', shortName: 'Napoli', league: 'serie-a',
    city: 'Naples', founded: 1926, stadium: 'Diego Armando Maradona', capacity: 54726,
    colors: ['#12A0C3', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/SSC_Napoli_logo.svg',
    website: 'https://www.sscnapoli.it',
    history: 'Fondé en 1926, Naples est la ville de Diego Maradona qui a mené le club à deux championnats mythiques (1987, 1990). Sous Luciano Spalletti en 2022-23, Naples a remporté un troisième Scudetto historique avec un jeu offensif exceptionnel.',
    manager: { name: 'Antonio Conte', since: 2024, nationality: '🇮🇹' },
    trophies: [
      { name: 'Serie A', count: 3 }, { name: 'Coppa Italia', count: 6 },
      { name: 'UEFA Cup', count: 1 }
    ],
    players: [
      { name: 'Victor Osimhen', position: 'Attaquant', number: 9, nationality: '🇳🇬' },
      { name: 'Khvicha Kvaratskhelia', position: 'Ailier', number: 77, nationality: '🇬🇪' },
      { name: 'Stanislav Lobotka', position: 'Milieu', number: 68, nationality: '🇸🇰' },
    ],
    standing: { pos: 2, played: 34, won: 22, drawn: 7, lost: 5, gf: 70, ga: 38, pts: 73 },
    news: [{ title: 'Napoli en lice pour le Scudetto', date: '2026-05-08' }]
  },
  {
    id: 'as-roma', name: 'AS Roma', shortName: 'Roma', league: 'serie-a',
    city: 'Rome', founded: 1927, stadium: 'Stadio Olimpico', capacity: 72698,
    colors: ['#A9221B', '#F5D027'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/f7/AS_Roma_logo_%282017%29.svg',
    website: 'https://www.asroma.com',
    history: 'Fondée en 1927, l\'AS Roma est le troisième club de Rome après la Lazio. 3 fois champion d\'Italie, vainqueur de la Conference League en 2022 — le premier trophée européen de José Mourinho depuis la Ligue des Champions 2004.',
    manager: { name: 'Daniele De Rossi', since: 2024, nationality: '🇮🇹' },
    trophies: [
      { name: 'Serie A', count: 3 }, { name: 'Coppa Italia', count: 9 },
      { name: 'Conference League', count: 1 }
    ],
    players: [
      { name: 'Paulo Dybala', position: 'Attaquant', number: 21, nationality: '🇦🇷' },
      { name: 'Romelu Lukaku', position: 'Attaquant', number: 90, nationality: '🇧🇪' },
    ],
    standing: { pos: 6, played: 34, won: 15, drawn: 9, lost: 10, gf: 54, ga: 48, pts: 54 },
    news: [{ title: 'De Rossi construit Roma pour l\'avenir', date: '2026-04-25' }]
  },

  // ===== LIGUE 1 =====
  {
    id: 'psg', name: 'Paris Saint-Germain', shortName: 'PSG', league: 'ligue-1',
    city: 'Paris', founded: 1970, stadium: 'Parc des Princes', capacity: 47929,
    colors: ['#003370', '#EF0107'], logo: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg',
    website: 'https://www.psg.fr',
    history: 'Fondé en 1970, le PSG est devenu le club dominant du football français depuis le rachat par Qatar Sports Investments en 2011. 12 championnats de France, détenteur du record de dépenses de transfert mondial avec les recrutements de Neymar (222M€) et Mbappé.',
    manager: { name: 'Luis Enrique', since: 2023, nationality: '🇪🇸' },
    trophies: [
      { name: 'Ligue 1', count: 12 }, { name: 'Coupe de France', count: 15 },
      { name: 'Coupe de la Ligue', count: 9 }
    ],
    players: [
      { name: 'Ousmane Dembélé', position: 'Ailier', number: 10, nationality: '🇫🇷' },
      { name: 'Bradley Barcola', position: 'Ailier', number: 29, nationality: '🇫🇷' },
      { name: 'Marquinhos', position: 'Défenseur', number: 5, nationality: '🇧🇷' },
      { name: 'Gianluigi Donnarumma', position: 'Gardien', number: 99, nationality: '🇮🇹' },
    ],
    standing: { pos: 1, played: 32, won: 24, drawn: 5, lost: 3, gf: 78, ga: 28, pts: 77 },
    news: [
      { title: 'PSG champion de France pour la 13e fois', date: '2026-05-09' },
      { title: 'Luis Enrique prolonge son contrat', date: '2026-04-22' },
    ]
  },
  {
    id: 'monaco', name: 'AS Monaco', shortName: 'Monaco', league: 'ligue-1',
    city: 'Monaco', founded: 1924, stadium: 'Stade Louis-II', capacity: 18523,
    colors: ['#D41027', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/e/ea/AS_Monaco_FC.svg',
    website: 'https://www.asmonaco.com',
    history: 'Fondé en 1924, l\'AS Monaco est un club principauté avec 8 titres de champion de France. La promotion des talents (Henry, Mbappé, Bernardo Silva, Lemar) est au cœur du projet sportif.',
    manager: { name: 'Adi Hütter', since: 2023, nationality: '🇦🇹' },
    trophies: [{ name: 'Ligue 1 / D1', count: 8 }, { name: 'Coupe de France', count: 5 }],
    players: [
      { name: 'Takumi Minamino', position: 'Milieu', number: 18, nationality: '🇯🇵' },
      { name: 'Wissam Ben Yedder', position: 'Attaquant', number: 10, nationality: '🇫🇷' },
    ],
    standing: { pos: 2, played: 32, won: 19, drawn: 7, lost: 6, gf: 65, ga: 38, pts: 64 },
    news: [{ title: 'Monaco en Ligue des Champions', date: '2026-05-07' }]
  },
  {
    id: 'marseille', name: 'Olympique de Marseille', shortName: 'OM', league: 'ligue-1',
    city: 'Marseille', founded: 1899, stadium: 'Orange Vélodrome', capacity: 67394,
    colors: ['#009BDE', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Olympique_Marseille_logo.svg',
    website: 'https://www.om.fr',
    history: 'Fondé en 1899, l\'OM est le seul club français à avoir remporté la Ligue des Champions (1993). 9 fois champion de France, le club dispose de la plus grande fanbase de France avec plus de 15 millions de supporters.',
    manager: { name: 'Roberto De Zerbi', since: 2024, nationality: '🇮🇹' },
    trophies: [
      { name: 'Ligue 1 / D1', count: 9 }, { name: 'Ligue des Champions', count: 1 },
      { name: 'Coupe de France', count: 10 }
    ],
    players: [
      { name: 'Pierre-Emerick Aubameyang', position: 'Attaquant', number: 9, nationality: '🇬🇦' },
      { name: 'Vitinha', position: 'Attaquant', number: 11, nationality: '🇵🇹' },
    ],
    standing: { pos: 3, played: 32, won: 18, drawn: 6, lost: 8, gf: 60, ga: 42, pts: 60 },
    news: [{ title: 'De Zerbi révolutionne le jeu marseillais', date: '2026-04-18' }]
  },
  {
    id: 'lyon', name: 'Olympique Lyonnais', shortName: 'OL', league: 'ligue-1',
    city: 'Lyon', founded: 1899, stadium: 'Groupama Stadium', capacity: 59186,
    colors: ['#1234C8', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/e/e9/Olympique_Lyonnais_%28logo%29.svg',
    website: 'https://www.olympiquelyonnais.com',
    history: 'Fondé en 1899, Lyon a dominé la Ligue 1 avec 7 titres consécutifs de 2002 à 2008. Le club dispose de l\'un des meilleurs centres de formation d\'Europe avec des talents comme Benzema, Lacazette, Umtiti.',
    manager: { name: 'Pierre Sage', since: 2023, nationality: '🇫🇷' },
    trophies: [
      { name: 'Ligue 1', count: 7 }, { name: 'Coupe de France', count: 5 },
      { name: 'Coupe de la Ligue', count: 1 }
    ],
    players: [
      { name: 'Alexandre Lacazette', position: 'Attaquant', number: 10, nationality: '🇫🇷' },
      { name: 'Rayan Cherki', position: 'Milieu', number: 18, nationality: '🇫🇷' },
    ],
    standing: { pos: 5, played: 32, won: 15, drawn: 7, lost: 10, gf: 55, ga: 45, pts: 52 },
    news: [{ title: 'Lyon en Europa League', date: '2026-05-05' }]
  },
  {
    id: 'nice', name: 'OGC Nice', shortName: 'Nice', league: 'ligue-1',
    city: 'Nice', founded: 1904, stadium: 'Allianz Riviera', capacity: 35624,
    colors: ['#000000', '#C7062D'], logo: 'https://upload.wikimedia.org/wikipedia/en/2/27/OGC_Nice_logo.svg',
    website: 'https://www.ogcnice.com',
    history: 'Fondé en 1904, Nice a remporté 4 championnats de France et est l\'un des clubs emblématiques de la Côte d\'Azur. Propriété de Sir Jim Ratcliffe (INEOS) depuis 2019, le club ambitionne un retour en Europe.',
    manager: { name: 'Francesco Farioli', since: 2023, nationality: '🇮🇹' },
    trophies: [{ name: 'Ligue 1 / D1', count: 4 }, { name: 'Coupe de France', count: 3 }],
    players: [
      { name: 'Terem Moffi', position: 'Attaquant', number: 11, nationality: '🇳🇬' },
      { name: 'Khéphren Thuram', position: 'Milieu', number: 8, nationality: '🇫🇷' },
    ],
    standing: { pos: 4, played: 32, won: 16, drawn: 8, lost: 8, gf: 52, ga: 38, pts: 56 },
    news: [{ title: 'Nice se qualifie pour la Conference League', date: '2026-05-04' }]
  },

  // ===== EREDIVISIE =====
  {
    id: 'ajax', name: 'AFC Ajax', shortName: 'Ajax', league: 'eredivisie',
    city: 'Amsterdam', founded: 1900, stadium: 'Johan Cruyff Arena', capacity: 54990,
    colors: ['#B00C20', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg',
    website: 'https://www.ajax.nl',
    history: 'Fondé en 1900, l\'Ajax est le club le plus titré des Pays-Bas et l\'un des plus influents de l\'histoire du football. 4 fois vainqueur de la Ligue des Champions, berceau du "football total" de Rinus Michels et Johan Cruyff. La formation Ajax est legendaire (Cruyff, Van Basten, Bergkamp, Seedorf, Sneijder).',
    manager: { name: 'Francesco Farioli', since: 2023, nationality: '🇮🇹' },
    trophies: [
      { name: 'Eredivisie', count: 36 }, { name: 'Ligue des Champions / C1', count: 4 },
      { name: 'KNVB Cup', count: 20 }
    ],
    players: [
      { name: 'Brian Brobbey', position: 'Attaquant', number: 9, nationality: '🇳🇱' },
      { name: 'Kenneth Taylor', position: 'Milieu', number: 6, nationality: '🇳🇱' },
    ],
    standing: { pos: 1, played: 32, won: 22, drawn: 6, lost: 4, gf: 78, ga: 35, pts: 72 },
    news: [{ title: 'Ajax champion des Pays-Bas', date: '2026-05-05' }]
  },
  {
    id: 'psv', name: 'PSV Eindhoven', shortName: 'PSV', league: 'eredivisie',
    city: 'Eindhoven', founded: 1913, stadium: 'Philips Stadion', capacity: 35000,
    colors: ['#E2001A', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/0/05/PSV_Eindhoven.svg',
    website: 'https://www.psv.nl',
    history: 'Fondé en 1913 comme équipe de Philips, le PSV est l\'un des trois grands du football néerlandais. 25 fois champion des Pays-Bas, vainqueur de la Ligue des Champions en 1988 avec Ruud Gullit et Ronald Koeman.',
    manager: { name: 'Peter Bosz', since: 2022, nationality: '🇳🇱' },
    trophies: [
      { name: 'Eredivisie', count: 25 }, { name: 'Ligue des Champions', count: 1 },
      { name: 'KNVB Cup', count: 9 }
    ],
    players: [
      { name: 'Luuk de Jong', position: 'Attaquant', number: 9, nationality: '🇳🇱' },
      { name: 'Xavi Simons', position: 'Milieu', number: 10, nationality: '🇳🇱' },
    ],
    standing: { pos: 2, played: 32, won: 20, drawn: 5, lost: 7, gf: 72, ga: 40, pts: 65 },
    news: [{ title: 'PSV en Ligue des Champions', date: '2026-05-03' }]
  },
  {
    id: 'feyenoord', name: 'Feyenoord Rotterdam', shortName: 'Feyenoord', league: 'eredivisie',
    city: 'Rotterdam', founded: 1908, stadium: 'De Kuip', capacity: 51117,
    colors: ['#CC0000', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/d/d6/Feyenoord_logo.svg',
    website: 'https://www.feyenoord.nl',
    history: 'Fondé en 1908, Feyenoord est le club du peuple de Rotterdam. 16 fois champion des Pays-Bas, vainqueur de la Ligue des Champions en 1970 et de la Coupe UEFA en 1974 et 2002.',
    manager: { name: 'Brian Priske', since: 2024, nationality: '🇩🇰' },
    trophies: [
      { name: 'Eredivisie', count: 16 }, { name: 'Ligue des Champions', count: 1 },
      { name: 'Coupe UEFA', count: 2 }
    ],
    players: [
      { name: 'Santiago Giménez', position: 'Attaquant', number: 9, nationality: '🇲🇽' },
    ],
    standing: { pos: 3, played: 32, won: 18, drawn: 7, lost: 7, gf: 65, ga: 42, pts: 61 },
    news: [{ title: 'Feyenoord finaliste de Conference League', date: '2026-04-30' }]
  },

  // ===== PRIMEIRA LIGA =====
  {
    id: 'benfica', name: 'Sport Lisboa e Benfica', shortName: 'Benfica', league: 'primeira-liga',
    city: 'Lisbonne', founded: 1904, stadium: 'Estádio da Luz', capacity: 64642,
    colors: ['#E31925', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/a/a2/SL_Benfica_logo.svg',
    website: 'https://www.slbenfica.pt',
    history: 'Fondé en 1904, le Benfica est le club le plus titré du Portugal avec 38 championnats. Deux fois vainqueur de la Ligue des Champions (1961, 1962), le club a formé de nombreux grands joueurs dont Eusébio, Luís Figo, Rui Costa.',
    manager: { name: 'Roger Schmidt', since: 2022, nationality: '🇩🇪' },
    trophies: [
      { name: 'Primeira Liga', count: 38 }, { name: 'Ligue des Champions', count: 2 },
      { name: 'Taça de Portugal', count: 26 }
    ],
    players: [
      { name: 'Gonçalo Ramos', position: 'Attaquant', number: 9, nationality: '🇵🇹' },
      { name: 'Ángel Di María', position: 'Ailier', number: 11, nationality: '🇦🇷' },
    ],
    standing: { pos: 1, played: 32, won: 24, drawn: 4, lost: 4, gf: 75, ga: 32, pts: 76 },
    news: [{ title: 'Benfica remporte la Primeira Liga', date: '2026-05-06' }]
  },
  {
    id: 'porto', name: 'FC Porto', shortName: 'Porto', league: 'primeira-liga',
    city: 'Porto', founded: 1893, stadium: 'Estádio do Dragão', capacity: 50033,
    colors: ['#013CA6', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/f1/FC_Porto.svg',
    website: 'https://www.fcporto.pt',
    history: 'Fondé en 1893, le FC Porto est l\'un des plus grands clubs européens. Deux fois vainqueur de la Ligue des Champions (1987, 2004 sous Mourinho), Porto est célèbre pour exporter les meilleurs joueurs vers les grands clubs européens.',
    manager: { name: 'Sérgio Conceição', since: 2017, nationality: '🇵🇹' },
    trophies: [
      { name: 'Primeira Liga', count: 30 }, { name: 'Ligue des Champions', count: 2 },
      { name: 'UEFA Cup', count: 1 }, { name: 'Taça de Portugal', count: 19 }
    ],
    players: [
      { name: 'Mehdi Taremi', position: 'Attaquant', number: 9, nationality: '🇮🇷' },
    ],
    standing: { pos: 2, played: 32, won: 21, drawn: 5, lost: 6, gf: 65, ga: 30, pts: 68 },
    news: [{ title: 'Porto toujours en course pour le titre', date: '2026-05-04' }]
  },
  {
    id: 'sporting-cp', name: 'Sporting CP', shortName: 'Sporting', league: 'primeira-liga',
    city: 'Lisbonne', founded: 1906, stadium: 'Estádio José Alvalade', capacity: 50095,
    colors: ['#006600', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/f3/Sporting_CP.svg',
    website: 'https://www.sporting.pt',
    history: 'Fondé en 1906, le Sporting est le troisième grand du Portugal. 20 fois champion, le club est connu pour sa formation exceptionnelle (Ronaldo, Nani, Quaresma, João Mário). L\'académie de Alcochete est l\'une des meilleures d\'Europe.',
    manager: { name: 'Rúben Amorim', since: 2020, nationality: '🇵🇹' },
    trophies: [
      { name: 'Primeira Liga', count: 20 }, { name: 'Taça de Portugal', count: 17 }
    ],
    players: [
      { name: 'Gyökeres Viktor', position: 'Attaquant', number: 9, nationality: '🇸🇪' },
    ],
    standing: { pos: 3, played: 32, won: 20, drawn: 4, lost: 8, gf: 68, ga: 38, pts: 64 },
    news: [{ title: 'Gyökeres: 40 buts toutes compétitions', date: '2026-04-28' }]
  },

  // ===== SUPER LIG =====
  {
    id: 'galatasaray', name: 'Galatasaray SK', shortName: 'Galatasaray', league: 'super-lig',
    city: 'Istanbul', founded: 1905, stadium: 'RAMS Park', capacity: 52280,
    colors: ['#F7A600', '#B0161C'], logo: 'https://upload.wikimedia.org/wikipedia/en/8/86/Galatasaray.svg',
    website: 'https://www.galatasaray.org',
    history: 'Fondé en 1905, Galatasaray est le club le plus titré de Turquie. Premier club turc à remporter un trophée européen avec la Coupe UEFA et la Supercoupe UEFA en 2000. Les "Lions" ont une des plus grandes fanbases au monde.',
    manager: { name: 'Okan Buruk', since: 2022, nationality: '🇹🇷' },
    trophies: [
      { name: 'Süper Lig', count: 24 }, { name: 'Coupe UEFA / Europa', count: 1 },
      { name: 'Supercoupe UEFA', count: 1 }
    ],
    players: [
      { name: 'Mauro Icardi', position: 'Attaquant', number: 9, nationality: '🇦🇷' },
      { name: 'Wilfried Zaha', position: 'Ailier', number: 22, nationality: '🇨🇮' },
    ],
    standing: { pos: 1, played: 32, won: 23, drawn: 5, lost: 4, gf: 72, ga: 32, pts: 74 },
    news: [{ title: 'Galatasaray champion de Turquie', date: '2026-05-08' }]
  },
  {
    id: 'fenerbahce', name: 'Fenerbahçe SK', shortName: 'Fenerbahçe', league: 'super-lig',
    city: 'Istanbul', founded: 1907, stadium: 'Şükrü Saracoğlu', capacity: 50509,
    colors: ['#003CA6', '#FFDE00'], logo: 'https://upload.wikimedia.org/wikipedia/en/8/84/Fenerbahce.svg',
    website: 'https://www.fenerbahce.org',
    history: 'Fondé en 1907, le Fenerbahçe est l\'un des plus grands clubs de Turquie avec 28 titres de champion. Le club dispute l\'un des derbies les plus chauds d\'Europe avec Galatasaray.',
    manager: { name: 'José Mourinho', since: 2024, nationality: '🇵🇹' },
    trophies: [{ name: 'Süper Lig', count: 28 }, { name: 'Türkiye Kupası', count: 8 }],
    players: [
      { name: 'Dzeko Edin', position: 'Attaquant', number: 9, nationality: '🇧🇦' },
      { name: 'Bright Osayi-Samuel', position: 'Défenseur', number: 13, nationality: '🇳🇬' },
    ],
    standing: { pos: 2, played: 32, won: 21, drawn: 4, lost: 7, gf: 65, ga: 38, pts: 67 },
    news: [{ title: 'Mourinho transforme Fenerbahçe', date: '2026-04-20' }]
  },
  {
    id: 'besiktas', name: 'Beşiktaş JK', shortName: 'Beşiktaş', league: 'super-lig',
    city: 'Istanbul', founded: 1903, stadium: 'Tüpraş Stadyumu', capacity: 41903,
    colors: ['#000000', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/b/bb/Be%C5%9Fikta%C5%9F_JK_logo.png',
    website: 'https://www.bjk.com.tr',
    history: 'Fondé en 1903, Beşiktaş est l\'un des trois grands d\'Istanbul. 16 fois champion de Turquie, les "Aigles Noirs" disposent d\'une très grande fanbase.',
    manager: { name: 'Giovanni van Bronckhorst', since: 2025, nationality: '🇳🇱' },
    trophies: [{ name: 'Süper Lig', count: 16 }, { name: 'Türkiye Kupası', count: 10 }],
    players: [
      { name: 'Georges-Kevin N\'Koudou', position: 'Ailier', number: 7, nationality: '🇫🇷' },
    ],
    standing: { pos: 3, played: 32, won: 17, drawn: 8, lost: 7, gf: 55, ga: 40, pts: 59 },
    news: [{ title: 'Beşiktaş en lice pour l\'Europe', date: '2026-05-02' }]
  },

  // ===== MLS =====
  {
    id: 'inter-miami', name: 'Inter Miami CF', shortName: 'Inter Miami', league: 'mls',
    city: 'Miami', founded: 2018, stadium: 'Chase Stadium', capacity: 19100,
    colors: ['#F7B5CD', '#231F20'], logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/1f/Inter_Miami_CF_Shield_2023.svg/250px-Inter_Miami_CF_Shield_2023.svg.png',
    website: 'https://www.intermiamicf.com',
    history: 'Fondé en 2018 par David Beckham, Inter Miami est rapidement devenu le club le plus médiatisé de MLS grâce à l\'arrivée de Lionel Messi en 2023. Le club vise le titre MLS Cup après avoir remporté la Supporters\' Shield.',
    manager: { name: 'Gerardo Martino', since: 2023, nationality: '🇦🇷' },
    trophies: [{ name: 'Supporters\' Shield', count: 1 }],
    players: [
      { name: 'Lionel Messi', position: 'Attaquant', number: 10, nationality: '🇦🇷' },
      { name: 'Sergio Busquets', position: 'Milieu', number: 5, nationality: '🇪🇸' },
      { name: 'Jordi Alba', position: 'Défenseur', number: 18, nationality: '🇪🇸' },
      { name: 'Luis Suárez', position: 'Attaquant', number: 9, nationality: '🇺🇾' },
    ],
    standing: { pos: 1, played: 20, won: 13, drawn: 4, lost: 3, gf: 42, ga: 22, pts: 43 },
    news: [
      { title: 'Messi MVP de la MLS', date: '2026-05-10' },
      { title: 'Inter Miami construit un nouveau stade', date: '2026-04-15' },
    ]
  },
  {
    id: 'la-galaxy', name: 'LA Galaxy', shortName: 'Galaxy', league: 'mls',
    city: 'Los Angeles', founded: 1996, stadium: 'Dignity Health Sports Park', capacity: 27000,
    colors: ['#00245D', '#FFD700'], logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/LA_Galaxy_logo.svg',
    website: 'https://www.lagalaxy.com',
    history: 'Fondé en 1996, le LA Galaxy est le club le plus titré de MLS avec 5 championnats. Le club a accueilli des stars comme Beckham, Donovan, Henry et Ibrahimovic.',
    manager: { name: 'Greg Vanney', since: 2021, nationality: '🇺🇸' },
    trophies: [{ name: 'MLS Cup', count: 5 }, { name: 'Supporters\' Shield', count: 4 }],
    players: [
      { name: 'Riqui Puig', position: 'Milieu', number: 6, nationality: '🇪🇸' },
    ],
    standing: { pos: 3, played: 20, won: 10, drawn: 5, lost: 5, gf: 35, ga: 30, pts: 35 },
    news: [{ title: 'Galaxy en playoffs MLS', date: '2026-05-01' }]
  },
  {
    id: 'nycfc', name: 'New York City FC', shortName: 'NYCFC', league: 'mls',
    city: 'New York', founded: 2013, stadium: 'Yankee Stadium', capacity: 47309,
    colors: ['#6CACE4', '#003087'], logo: 'https://upload.wikimedia.org/wikipedia/en/c/c7/New_York_City_FC.svg',
    website: 'https://www.nycfc.com',
    history: 'Fondé en 2013 comme filiale de Manchester City (City Football Group), NYCFC a remporté sa première MLS Cup en 2021 en battant Portland aux tirs au but.',
    manager: { name: 'Nick Cushing', since: 2021, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    trophies: [{ name: 'MLS Cup', count: 1 }],
    players: [
      { name: 'Valentin Castellanos', position: 'Attaquant', number: 11, nationality: '🇦🇷' },
    ],
    standing: { pos: 2, played: 20, won: 11, drawn: 4, lost: 5, gf: 38, ga: 28, pts: 37 },
    news: [{ title: 'NYCFC en tête de la conférence Est', date: '2026-04-28' }]
  },
  {
    id: 'seattle-sounders', name: 'Seattle Sounders FC', shortName: 'Seattle', league: 'mls',
    city: 'Seattle', founded: 2007, stadium: 'Lumen Field', capacity: 69000,
    colors: ['#005595', '#5D9732'], logo: 'https://upload.wikimedia.org/wikipedia/en/f/f2/Seattle_Sounders_FC_logo.svg',
    website: 'https://www.soundersfc.com',
    history: 'Fondé en 2007, Seattle Sounders est le club avec la plus grande affluence de MLS. 2 fois champion de MLS (2016, 2019), vainqueur de la CONCACAF Champions League en 2022.',
    manager: { name: 'Brian Schmetzer', since: 2016, nationality: '🇺🇸' },
    trophies: [{ name: 'MLS Cup', count: 2 }, { name: 'CCL', count: 1 }],
    players: [
      { name: 'Jordan Morris', position: 'Ailier', number: 13, nationality: '🇺🇸' },
    ],
    standing: { pos: 4, played: 20, won: 9, drawn: 6, lost: 5, gf: 32, ga: 28, pts: 33 },
    news: [{ title: 'Sounders visent un 3e titre MLS', date: '2026-04-22' }]
  },

  // ===== BRASILEIRAO =====
  {
    id: 'flamengo', name: 'CR Flamengo', shortName: 'Flamengo', league: 'brasileirao',
    city: 'Rio de Janeiro', founded: 1895, stadium: 'Maracanã', capacity: 78838,
    colors: ['#CC0000', '#000000'], logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Flamengo_braz_logo.svg',
    website: 'https://www.flamengo.com.br',
    history: 'Fondé en 1895, le Flamengo est le club brésilien avec la plus grande fanbase (estimée à 45 millions). 2 fois vainqueur de la Copa Libertadores (1981, 2019 sous Jorge Jesus), 4 fois champion d\'Amérique du Sud.',
    manager: { name: 'Tite', since: 2023, nationality: '🇧🇷' },
    trophies: [
      { name: 'Brasileirão', count: 8 }, { name: 'Copa Libertadores', count: 3 },
      { name: 'Copa do Brasil', count: 4 }
    ],
    players: [
      { name: 'Gabriel Barbosa (Gabigol)', position: 'Attaquant', number: 99, nationality: '🇧🇷' },
      { name: 'Éverton Ribeiro', position: 'Milieu', number: 7, nationality: '🇧🇷' },
    ],
    standing: { pos: 2, played: 28, won: 16, drawn: 7, lost: 5, gf: 55, ga: 30, pts: 55 },
    news: [{ title: 'Gabigol revient en forme', date: '2026-05-05' }]
  },
  {
    id: 'palmeiras', name: 'SE Palmeiras', shortName: 'Palmeiras', league: 'brasileirao',
    city: 'São Paulo', founded: 1914, stadium: 'Allianz Parque', capacity: 43713,
    colors: ['#005A2B', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Palmeiras_logo.svg',
    website: 'https://www.palmeiras.com.br',
    history: 'Fondé en 1914, Palmeiras est le club le plus titré du Brésil avec 11 championnats nationaux. Double vainqueur de la Copa Libertadores (2020, 2021), le "Verdão" est l\'équipe de référence du football brésilien actuel.',
    manager: { name: 'Abel Ferreira', since: 2020, nationality: '🇵🇹' },
    trophies: [
      { name: 'Brasileirão', count: 11 }, { name: 'Copa Libertadores', count: 3 },
      { name: 'Copa do Brasil', count: 5 }
    ],
    players: [
      { name: 'Endrick', position: 'Attaquant', number: 9, nationality: '🇧🇷' },
      { name: 'Raphael Veiga', position: 'Milieu', number: 23, nationality: '🇧🇷' },
    ],
    standing: { pos: 1, played: 28, won: 18, drawn: 5, lost: 5, gf: 58, ga: 28, pts: 59 },
    news: [{ title: 'Palmeiras en tête du Brasileirão', date: '2026-05-08' }]
  },
  {
    id: 'santos', name: 'Santos FC', shortName: 'Santos', league: 'brasileirao',
    city: 'Santos', founded: 1912, stadium: 'Vila Belmiro', capacity: 16068,
    colors: ['#000000', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Santos_FC_logo.png',
    website: 'https://www.santosfc.com.br',
    history: 'Fondé en 1912, Santos est le club de Pelé qui y a joué de 1956 à 1974. Deux fois vainqueur de la Copa Libertadores (1962, 1963), le club reste une icône du football brésilien malgré ses difficultés récentes.',
    manager: { name: 'Fábio Carille', since: 2024, nationality: '🇧🇷' },
    trophies: [
      { name: 'Brasileirão', count: 8 }, { name: 'Copa Libertadores', count: 2 }
    ],
    players: [
      { name: 'Marcos Leonardo', position: 'Attaquant', number: 9, nationality: '🇧🇷' },
    ],
    standing: { pos: 8, played: 28, won: 10, drawn: 8, lost: 10, gf: 38, ga: 42, pts: 38 },
    news: [{ title: 'Santos dans la course au top 10', date: '2026-04-25' }]
  },

  // ===== PRIMERA DIVISION ARGENTINA =====
  {
    id: 'river-plate', name: 'Club Atlético River Plate', shortName: 'River Plate', league: 'primera-division',
    city: 'Buenos Aires', founded: 1901, stadium: 'Estadio Monumental', capacity: 84567,
    colors: ['#CC0000', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/River_Plate_logo.svg',
    website: 'https://www.cariverplate.com.ar',
    history: 'Fondé en 1901, River Plate est l\'un des deux grands du football argentin avec Boca Juniors. 37 fois champion d\'Argentine, 4 fois vainqueur de la Copa Libertadores dont la célèbre victoire contre Boca en finale à Madrid en 2018.',
    manager: { name: 'Marcelo Gallardo', since: 2022, nationality: '🇦🇷' },
    trophies: [
      { name: 'Primera División', count: 37 }, { name: 'Copa Libertadores', count: 4 },
      { name: 'Recopa Sudamericana', count: 4 }
    ],
    players: [
      { name: 'Julián Álvarez', position: 'Attaquant', number: 9, nationality: '🇦🇷' },
      { name: 'Enzo Pérez', position: 'Milieu', number: 8, nationality: '🇦🇷' },
    ],
    standing: { pos: 1, played: 22, won: 14, drawn: 5, lost: 3, gf: 42, ga: 20, pts: 47 },
    news: [{ title: 'Gallardo fête 2 ans de retour triomphal', date: '2026-05-07' }]
  },
  {
    id: 'boca-juniors', name: 'Club Atlético Boca Juniors', shortName: 'Boca Juniors', league: 'primera-division',
    city: 'Buenos Aires', founded: 1905, stadium: 'La Bombonera', capacity: 57395,
    colors: ['#003087', '#FFD700'], logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Boca_Juniors_Logo.svg',
    website: 'https://www.bocajuniors.com.ar',
    history: 'Fondé en 1905 dans le quartier de La Boca par des immigrants italiens, Boca Juniors est le club des travailleurs, rival éternel de River Plate. 34 championnats d\'Argentine, 6 Copa Libertadores. La Bombonera est l\'un des stades les plus impressionnants au monde.',
    manager: { name: 'Diego Martínez', since: 2023, nationality: '🇦🇷' },
    trophies: [
      { name: 'Primera División', count: 34 }, { name: 'Copa Libertadores', count: 6 },
      { name: 'Intercontinentale', count: 3 }
    ],
    players: [
      { name: 'Edinson Cavani', position: 'Attaquant', number: 21, nationality: '🇺🇾' },
      { name: 'Marcos Rojo', position: 'Défenseur', number: 6, nationality: '🇦🇷' },
    ],
    standing: { pos: 2, played: 22, won: 13, drawn: 4, lost: 5, gf: 38, ga: 24, pts: 43 },
    news: [{ title: 'Boca-River : superclásico légendaire', date: '2026-04-18' }]
  },

  // ===== SAUDI PRO LEAGUE =====
  {
    id: 'al-hilal', name: 'Al-Hilal SFC', shortName: 'Al-Hilal', league: 'saudi-pro',
    city: 'Riyadh', founded: 1957, stadium: 'Mrsool Park', capacity: 47345,
    colors: ['#004B9E', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/7/71/Al-Hilal_FC_Logo.svg',
    website: 'https://www.alhilal.com',
    history: 'Fondé en 1957, Al-Hilal est le club le plus titré d\'Arabie Saoudite et d\'Asie avec 18 championnats. Finaliste de la Coupe du Monde des Clubs en 2023 contre Manchester City.',
    manager: { name: 'Jorge Jesus', since: 2023, nationality: '🇵🇹' },
    trophies: [
      { name: 'Saudi Pro League', count: 18 }, { name: 'AFC Champions League', count: 4 }
    ],
    players: [
      { name: 'Neymar Jr', position: 'Attaquant', number: 10, nationality: '🇧🇷' },
      { name: 'Kalidou Koulibaly', position: 'Défenseur', number: 3, nationality: '🇸🇳' },
      { name: 'Bono', position: 'Gardien', number: 99, nationality: '🇲🇦' },
    ],
    standing: { pos: 1, played: 30, won: 22, drawn: 4, lost: 4, gf: 72, ga: 28, pts: 70 },
    news: [{ title: 'Al-Hilal champion d\'Arabie Saoudite', date: '2026-05-10' }]
  },
  {
    id: 'al-nassr', name: 'Al-Nassr FC', shortName: 'Al-Nassr', league: 'saudi-pro',
    city: 'Riyadh', founded: 1955, stadium: 'Al-Awwal Park', capacity: 25000,
    colors: ['#FFD700', '#0047AB'], logo: 'https://upload.wikimedia.org/wikipedia/en/8/8d/Al-Nassr_FC_Logo.svg',
    website: 'https://www.alnassr.com.sa',
    history: 'Fondé en 1955, Al-Nassr a gagné une visibilité mondiale depuis l\'arrivée de Cristiano Ronaldo en janvier 2023. 9 fois champion d\'Arabie Saoudite.',
    manager: { name: 'Luís Castro', since: 2023, nationality: '🇵🇹' },
    trophies: [{ name: 'Saudi Pro League', count: 9 }],
    players: [
      { name: 'Cristiano Ronaldo', position: 'Attaquant', number: 7, nationality: '🇵🇹' },
      { name: 'Sadio Mané', position: 'Ailier', number: 10, nationality: '🇸🇳' },
    ],
    standing: { pos: 2, played: 30, won: 20, drawn: 5, lost: 5, gf: 68, ga: 35, pts: 65 },
    news: [
      { title: 'Ronaldo: 900 buts en carrière', date: '2026-05-05' },
      { title: 'Al-Nassr en finale AFC Champions League', date: '2026-04-30' },
    ]
  },
  {
    id: 'al-ittihad', name: 'Al-Ittihad Club', shortName: 'Al-Ittihad', league: 'saudi-pro',
    city: 'Djeddah', founded: 1927, stadium: 'King Abdulaziz Stadium', capacity: 62345,
    colors: ['#000000', '#FFD700'], logo: 'https://upload.wikimedia.org/wikipedia/en/1/1e/Al-Ittihad_Club.svg',
    website: 'https://www.al-ittihad.com',
    history: 'Fondé en 1927, Al-Ittihad est le club le plus populaire de Djeddah. 8 fois champion d\'Arabie Saoudite, 2 fois champion d\'Asie.',
    manager: { name: 'Nuno Espírito Santo', since: 2024, nationality: '🇵🇹' },
    trophies: [{ name: 'Saudi Pro League', count: 8 }, { name: 'AFC Champions League', count: 2 }],
    players: [
      { name: 'Karim Benzema', position: 'Attaquant', number: 9, nationality: '🇫🇷' },
      { name: 'N\'Golo Kanté', position: 'Milieu', number: 5, nationality: '🇫🇷' },
    ],
    standing: { pos: 3, played: 30, won: 18, drawn: 6, lost: 6, gf: 60, ga: 38, pts: 60 },
    news: [{ title: 'Benzema-Kanté : duo décisif', date: '2026-04-22' }]
  },

  // ===== J1 LEAGUE =====
  {
    id: 'vissel-kobe', name: 'Vissel Kobe', shortName: 'Vissel Kobe', league: 'j1-league',
    city: 'Kobé', founded: 1966, stadium: 'Noevir Stadium Kobe', capacity: 30132,
    colors: ['#9F1D3B', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/1/1a/Vissel_Kobe_Logo_2019.svg',
    website: 'https://www.vissel-kobe.co.jp',
    history: 'Fondé en 1966, Vissel Kobé a connu une popularité mondiale avec l\'arrivée d\'Iniesta (2018-2023) et David Villa. Le club a remporté son premier titre avec la Coupe de l\'Empereur en 2019 puis le J1 League en 2023.',
    manager: { name: 'Takayuki Yoshida', since: 2021, nationality: '🇯🇵' },
    trophies: [{ name: 'J1 League', count: 1 }, { name: 'Coupe de l\'Empereur', count: 1 }],
    players: [
      { name: 'Kyogo Furuhashi', position: 'Attaquant', number: 10, nationality: '🇯🇵' },
    ],
    standing: { pos: 1, played: 28, won: 18, drawn: 5, lost: 5, gf: 55, ga: 28, pts: 59 },
    news: [{ title: 'Vissel Kobe en tête de la J1 League', date: '2026-05-06' }]
  },
  {
    id: 'urawa-reds', name: 'Urawa Red Diamonds', shortName: 'Urawa Reds', league: 'j1-league',
    city: 'Saitama', founded: 1950, stadium: 'Saitama Stadium', capacity: 62000,
    colors: ['#D6001C', '#000000'], logo: 'https://upload.wikimedia.org/wikipedia/en/3/3d/Urawa_Red_Diamonds_logo.svg',
    website: 'https://www.urawa-reds.co.jp',
    history: 'Fondé en 1950, Urawa est l\'un des clubs fondateurs de la J-League et triple champion d\'Asie (2007, 2017, 2022). Le Saitama Stadium avec 62000 places est le plus grand du Japon.',
    manager: { name: 'Maciej Skorza', since: 2022, nationality: '🇵🇱' },
    trophies: [
      { name: 'J1 League', count: 2 }, { name: 'AFC Champions League', count: 3 }
    ],
    players: [
      { name: 'Takahiro Sekine', position: 'Ailier', number: 11, nationality: '🇯🇵' },
    ],
    standing: { pos: 3, played: 28, won: 14, drawn: 8, lost: 6, gf: 48, ga: 35, pts: 50 },
    news: [{ title: 'Urawa en Ligue des Champions Asiatique', date: '2026-04-20' }]
  },

  // ===== SCOTTISH PREMIERSHIP =====
  {
    id: 'celtic', name: 'Celtic FC', shortName: 'Celtic', league: 'scottish-prem',
    city: 'Glasgow', founded: 1887, stadium: 'Celtic Park', capacity: 60411,
    colors: ['#16A552', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/3/35/Celtic_FC_crest.svg',
    website: 'https://www.celticfc.com',
    history: 'Fondé en 1887 par le frère Walfrid pour nourrir les pauvres de Glasgow, le Celtic est l\'un des clubs les plus emblématiques du monde. Premier club britannique à remporter la Ligue des Champions en 1967 avec les "Lisbon Lions" sous Jock Stein. 54 championnats d\'Écosse.',
    manager: { name: 'Brendan Rodgers', since: 2023, nationality: '🇬🇧' },
    trophies: [
      { name: 'Scottish Premiership / Division', count: 54 }, { name: 'Ligue des Champions', count: 1 },
      { name: 'Scottish Cup', count: 42 }
    ],
    players: [
      { name: 'Kyogo Furuhashi', position: 'Attaquant', number: 8, nationality: '🇯🇵' },
      { name: 'Callum McGregor', position: 'Milieu', number: 42, nationality: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
    ],
    standing: { pos: 1, played: 35, won: 27, drawn: 4, lost: 4, gf: 90, ga: 35, pts: 85 },
    news: [{ title: 'Celtic champion d\'Écosse pour la 11e fois consécutive', date: '2026-05-08' }]
  },
  {
    id: 'rangers', name: 'Rangers FC', shortName: 'Rangers', league: 'scottish-prem',
    city: 'Glasgow', founded: 1872, stadium: 'Ibrox Stadium', capacity: 50817,
    colors: ['#0000FF', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/e/e8/Rangers_FC_logo.svg',
    website: 'https://www.rangers.co.uk',
    history: 'Fondé en 1872, les Rangers sont le club le plus titré au monde avec 55 championnats d\'Écosse (un record mondial). Rival éternel du Celtic dans l\'Old Firm, l\'un des derbies les plus intenses de l\'histoire.',
    manager: { name: 'Philippe Clément', since: 2023, nationality: '🇧🇪' },
    trophies: [
      { name: 'Scottish Premiership / Division', count: 55 }, { name: 'Scottish Cup', count: 34 },
      { name: 'Coupe des Vainqueurs', count: 1 }
    ],
    players: [
      { name: 'Cyriel Dessers', position: 'Attaquant', number: 9, nationality: '🇳🇬' },
      { name: 'James Tavernier', position: 'Défenseur', number: 2, nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    ],
    standing: { pos: 2, played: 35, won: 24, drawn: 3, lost: 8, gf: 75, ga: 42, pts: 75 },
    news: [{ title: 'Rangers en finale de Coupe d\'Écosse', date: '2026-05-04' }]
  },

  // ===== BELGIAN PRO LEAGUE =====
  {
    id: 'club-brugge', name: 'Club Brugge KV', shortName: 'Club Brugge', league: 'belgian-pro',
    city: 'Bruges', founded: 1891, stadium: 'Jan Breydel Stadion', capacity: 29042,
    colors: ['#003FA7', '#000000'], logo: 'https://upload.wikimedia.org/wikipedia/en/d/d6/Club_Brugge_logo.svg',
    website: 'https://www.clubbrugge.be',
    history: 'Fondé en 1891, le Club Brugge est le club le plus titré de Belgique avec 19 championnats. Finaliste de la Coupe UEFA en 1976 et finaliste de la Coupe des Champions en 1978.',
    manager: { name: 'Nicky Hayen', since: 2024, nationality: '🇧🇪' },
    trophies: [{ name: 'Belgian Pro League', count: 19 }, { name: 'Coupe de Belgique', count: 11 }],
    players: [
      { name: 'Ferran Jutglà', position: 'Attaquant', number: 9, nationality: '🇪🇸' },
      { name: 'Andreas Skov Olsen', position: 'Ailier', number: 11, nationality: '🇩🇰' },
    ],
    standing: { pos: 1, played: 30, won: 20, drawn: 5, lost: 5, gf: 65, ga: 30, pts: 65 },
    news: [{ title: 'Club Brugge champion de Belgique', date: '2026-05-05' }]
  },
  {
    id: 'anderlecht', name: 'RSC Anderlecht', shortName: 'Anderlecht', league: 'belgian-pro',
    city: 'Bruxelles', founded: 1908, stadium: 'Lotto Park', capacity: 21500,
    colors: ['#6B0F8B', '#FFFFFF'], logo: 'https://upload.wikimedia.org/wikipedia/en/9/9b/RSC_Anderlecht_logo.svg',
    website: 'https://www.rsca.be',
    history: 'Fondé en 1908, Anderlecht est le club belge le plus connu à l\'étranger. 34 fois champion de Belgique, deux fois vainqueur de la Coupe UEFA (1983, 1984), finaliste de la Coupe des Champions 1985.',
    manager: { name: 'Brian Riemer', since: 2022, nationality: '🇩🇰' },
    trophies: [
      { name: 'Belgian Pro League', count: 34 }, { name: 'Coupe UEFA', count: 2 }
    ],
    players: [
      { name: 'Yari Verschaeren', position: 'Milieu', number: 10, nationality: '🇧🇪' },
    ],
    standing: { pos: 2, played: 30, won: 18, drawn: 6, lost: 6, gf: 58, ga: 38, pts: 60 },
    news: [{ title: 'Anderlecht en Europa Conference League', date: '2026-05-02' }]
  },
];

// Helper functions
function getTeamsByLeague(leagueId) {
  return TEAMS.filter(t => t.league === leagueId);
}

function getTeamById(teamId) {
  return TEAMS.find(t => t.id === teamId);
}

function getLeagueById(leagueId) {
  return LEAGUES.find(l => l.id === leagueId);
}

function searchTeams(query) {
  const q = query.toLowerCase();
  return TEAMS.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.shortName.toLowerCase().includes(q) ||
    t.city.toLowerCase().includes(q) ||
    t.league.includes(q)
  );
}

function getLeagueStandings(leagueId) {
  return getTeamsByLeague(leagueId)
    .sort((a, b) => {
      if (b.standing.pts !== a.standing.pts) return b.standing.pts - a.standing.pts;
      const gdA = a.standing.gf - a.standing.ga;
      const gdB = b.standing.gf - b.standing.ga;
      return gdB - gdA;
    });
}
