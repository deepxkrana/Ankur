/** Career timeline data */

export interface TimelineEntry {
  id:          string
  year:        string
  title:       string
  subtitle:    string
  description?: string
  isMajor:     boolean
}

export const timeline: TimelineEntry[] = [
  {
    id: '1',
    year: '2024',
    title: 'Emmy Nomination — Outstanding Directing',
    subtitle: '"The Signal" · HBO',
    description:
      'Nominated for four Emmy Awards including Outstanding Directing for a Drama Series. The Signal became HBO\'s most-watched drama premiere of the year.',
    isMajor: true,
  },
  {
    id: '2',
    year: '2022',
    title: 'DGA Award — Outstanding Dramatic Series',
    subtitle: '"Fault Lines" · ABC',
    description:
      'Three-season run concludes with a DGA Award win and a Peabody nomination. The show ran for 36 episodes and was praised for its multi-generational storytelling.',
    isMajor: true,
  },
  {
    id: '3',
    year: '2020',
    title: 'Peabody Award — Outstanding Limited Series',
    subtitle: '"The Bellhaven Affair" · Apple TV+',
    description:
      'Six-part period limited series wins the Peabody Award and an AFI distinction for Outstanding Production Design.',
    isMajor: true,
  },
  {
    id: '4',
    year: '2018',
    title: 'Sundance Selection',
    subtitle: '"City of Ghosts" Documentary',
    description:
      'Feature documentary selected for the Sundance Film Festival and acquired by PBS for broadcast. Awarded the AFI Award for Best Documentary.',
    isMajor: false,
  },
  {
    id: '5',
    year: '2015',
    title: 'Debut TV Pilot',
    subtitle: '"Last Summer" · Lifetime',
    description:
      'Directorial television debut. The pilot was praised by IndieWire as "a debut of astonishing confidence and visual clarity."',
    isMajor: false,
  },
]
