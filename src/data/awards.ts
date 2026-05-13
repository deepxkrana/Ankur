/** Awards & accolades data */

export interface Award {
  id:        string
  name:      string
  ceremony:  string
  year:      number
  category:  string
  iconType:  'trophy' | 'star' | 'medal' | 'award'
  won:       boolean
}

export const awards: Award[] = [
  {
    id: '1',
    name: 'Emmy Award — Nominated',
    ceremony: 'Primetime Emmy Awards',
    year: 2024,
    category: 'Outstanding Directing for a Drama Series — "The Signal"',
    iconType: 'trophy',
    won: false,
  },
  {
    id: '2',
    name: 'DGA Award — Winner',
    ceremony: 'Directors Guild of America',
    year: 2022,
    category: 'Outstanding Directing — Drama Series — "Fault Lines"',
    iconType: 'medal',
    won: true,
  },
  {
    id: '3',
    name: 'Peabody Award — Winner',
    ceremony: 'Peabody Awards',
    year: 2021,
    category: 'Outstanding Limited Series — "The Bellhaven Affair"',
    iconType: 'star',
    won: true,
  },
  {
    id: '4',
    name: 'AFI Award — Winner',
    ceremony: 'American Film Institute',
    year: 2019,
    category: 'Outstanding Achievement in Documentary Filmmaking',
    iconType: 'award',
    won: true,
  },
]
