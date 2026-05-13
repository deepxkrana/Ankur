/** Press quotes and interview data */

export interface PressQuote {
  id:          string
  quote:       string
  author:      string
  publication: string
  articleUrl:  string
  initials:    string
}

export interface PressInterview {
  id:          string
  title:       string
  publication: string
  date:        string
  url:         string
}

export const pressQuotes: PressQuote[] = [
  {
    id: '1',
    quote:
      'A director with a singular eye for human contradiction. Osei extracts performances that lay bare what most actors spend careers concealing.',
    author: 'Kristin Shore',
    publication: 'Variety',
    articleUrl: '#',
    initials: 'KS',
  },
  {
    id: '2',
    quote:
      'Paces tension with the precision of a Swiss clock — every scene arrives exactly when it must, and not a frame is wasted. "The Signal" is a masterwork.',
    author: 'Daniel Mercer',
    publication: 'The Hollywood Reporter',
    articleUrl: '#',
    initials: 'DM',
  },
  {
    id: '3',
    quote:
      'Extracts performances that feel utterly unguarded, then wraps them in a visual language so assured it borders on poetry. One of television\'s most essential new voices.',
    author: 'Priya Nair',
    publication: 'IndieWire',
    articleUrl: '#',
    initials: 'PN',
  },
  {
    id: '4',
    quote:
      'In an era of algorithmic storytelling, Osei makes television that insists on being seen — and felt. "The Bellhaven Affair" is the work of a genuine artist.',
    author: 'James Calloway',
    publication: 'The New Yorker',
    articleUrl: '#',
    initials: 'JC',
  },
]

export const pressInterviews: PressInterview[] = [
  {
    id: '1',
    title: '"The Signal" Director Nadia Osei on Crafting HBO\'s Most Gripping Drama',
    publication: 'The Hollywood Reporter',
    date: 'March 2024',
    url: '#',
  },
  {
    id: '2',
    title: 'Nadia Osei on Why "Fault Lines" Changed How She Thinks About Family',
    publication: 'Variety',
    date: 'November 2022',
    url: '#',
  },
  {
    id: '3',
    title: 'The Woman Behind "City of Ghosts" Reflects on Two Years in Detroit',
    publication: 'IndieWire',
    date: 'January 2018',
    url: '#',
  },
  {
    id: '4',
    title: 'Nadia Osei Wins Peabody: "Every Frame Has to Earn Its Place"',
    publication: 'Deadline',
    date: 'May 2021',
    url: '#',
  },
]
