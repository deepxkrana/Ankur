/** All project data for the Work page */

export interface Credit {
  role: string
  name: string
}

export interface Project {
  id:        string
  title:     string
  slug:      string
  genre:     'Drama' | 'Comedy' | 'Limited' | 'Pilot' | 'Documentary'
  network:   string
  year:      number
  thumbnail: string
  videoUrl:  string
  synopsis:  string
  credits:   Credit[]
  featured:  boolean
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'The Signal',
    slug: 'the-signal',
    genre: 'Drama',
    network: 'HBO',
    year: 2024,
    thumbnail: '/images/project_signal.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    synopsis:
      'A brilliant cryptographer unravels a decades-long government conspiracy while racing to protect the one person who holds the key to its exposure. Nominated for four Emmy Awards including Outstanding Directing.',
    credits: [
      { role: 'Director', name: 'Nadia Osei' },
      { role: 'Executive Producer', name: 'Nadia Osei' },
      { role: 'Showrunner', name: 'Marcus Webb' },
      { role: 'Cinematographer', name: 'Lena Hofer' },
    ],
    featured: true,
  },
  {
    id: '2',
    title: 'Fault Lines',
    slug: 'fault-lines',
    genre: 'Drama',
    network: 'ABC',
    year: 2021,
    thumbnail: '/images/project_faultlines.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    synopsis:
      'Three generations of a fracturing American family navigate grief, ambition, and long-buried secrets across three seasons. Awarded the DGA Award for Outstanding Dramatic Series.',
    credits: [
      { role: 'Director', name: 'Nadia Osei' },
      { role: 'Showrunner', name: 'Rachel Isenberg' },
      { role: 'Cinematographer', name: 'Tomás Reyes' },
    ],
    featured: false,
  },
  {
    id: '3',
    title: 'City of Ghosts',
    slug: 'city-of-ghosts',
    genre: 'Documentary',
    network: 'PBS / Sundance',
    year: 2018,
    thumbnail: '/images/project_ghosts.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    synopsis:
      'An unflinching portrait of displacement in post-industrial Detroit, following five families over two years as they navigate loss, resilience, and community reinvention. Sundance Selection 2018.',
    credits: [
      { role: 'Director', name: 'Nadia Osei' },
      { role: 'Producer', name: 'Nadia Osei' },
      { role: 'Editor', name: 'Chioma Adeyemi' },
    ],
    featured: false,
  },
  {
    id: '4',
    title: 'Last Summer',
    slug: 'last-summer',
    genre: 'Pilot',
    network: 'FX',
    year: 2022,
    thumbnail: '/images/project_lastchance.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    synopsis:
      'A woman returns to her coastal hometown after fifteen years to settle her mother\'s estate — and reopens the wound of an unresolved disappearance. Picked up to series after a critically acclaimed pilot.',
    credits: [
      { role: 'Director', name: 'Nadia Osei' },
      { role: 'Writer', name: 'Evelyn Park' },
      { role: 'Cinematographer', name: 'Lena Hofer' },
    ],
    featured: false,
  },
  {
    id: '5',
    title: 'Off the Record',
    slug: 'off-the-record',
    genre: 'Comedy',
    network: 'Netflix',
    year: 2023,
    thumbnail: '/images/project_comedy.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    synopsis:
      'A chaotic music PR firm staffed entirely by former child actors navigates the streaming era with equal parts panic and absurdity. Critics hailed it as "the funniest ensemble comedy in years."',
    credits: [
      { role: 'Director', name: 'Nadia Osei' },
      { role: 'Creator', name: 'Jordan Finch' },
      { role: 'Cinematographer', name: 'Suki Tanaka' },
    ],
    featured: false,
  },
  {
    id: '6',
    title: 'The Bellhaven Affair',
    slug: 'the-bellhaven-affair',
    genre: 'Limited',
    network: 'Apple TV+',
    year: 2020,
    thumbnail: '/images/project_limited.png',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    synopsis:
      'A six-part limited series unraveling the mystery of a 1920s English aristocrat\'s disappearance through the eyes of the woman hired to bury it. Peabody Award winner for Outstanding Limited Series.',
    credits: [
      { role: 'Director', name: 'Nadia Osei' },
      { role: 'Writer', name: 'Oliver Haas' },
      { role: 'Production Designer', name: 'Anneliese Wolff' },
    ],
    featured: false,
  },
]
