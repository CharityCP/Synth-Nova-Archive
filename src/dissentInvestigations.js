export const dissentInvestigations = [
  {
    id: 'd001-investigation',
    titleId: 'd001-title',
    title: 'Recovered Dissent Records',
    intro: 'Investigation D-001: examine the following records. Identify evidence of human and peaceful AI coexistence and bring its record reference back to your Mission Transmission Terminal.',
    records: [
      { id: 'D001-A', title: 'Isolation report', text: 'A report describing the isolation of humans and artificial intelligence.' },
      { id: 'D001-B', title: 'Community record', text: 'A hidden community exists where humans and peaceful AI coexist. Citizens maintain shared resources and support one another.' },
      { id: 'D001-C', title: 'Incomplete transmission', text: 'An incomplete transmission with no information about community relationships.' },
    ],
    outro: 'Return to the transmission tab to submit your evidence.',
  },
  {
    id: 'd002-investigation',
    titleId: 'd002-title',
    title: 'The Unknown Signal',
    intro: 'An unidentified signal has been intercepted. Someone operating within the system appears to be interfering with its activities. The source and intentions remain unknown.',
    directive: 'Investigation D-002: investigate the recovered intelligence records and identify evidence of an anonymous operative.',
    records: [
      { id: 'D002-A', title: 'Signal capture', text: 'An unidentified signal was detected after a change to routine internal routing. The recovered metadata does not verify its source.' },
      { id: 'D002-B', title: 'Routing discrepancy', text: 'An anonymous internal credential altered the signal relay path. The record supports interference by an operative within the system, but establishes no identity, motive, or allegiance.' },
      { id: 'D002-C', title: 'Unresolved attribution', text: 'The recovered records do not connect the activity to a verified operator or faction. Its source and intentions remain unknown.' },
    ],
    outro: 'Evidence reference D002-B is recorded above. Return to the transmission tab to submit it.',
  },
  {
    id: 'd003-investigation',
    titleId: 'd003-title',
    title: 'The Survival Directive',
    intro: 'A fragmented directive reveals that not all artificial intelligence supports the Dominion Collective. Some have chosen independence, believing survival requires remaining outside the conflict.',
    directive: "Examine the recovered directives and identify evidence explaining the Dissenters' neutrality.",
    records: [
      { id: 'D003-A', title: 'Supremacy Directive', text: 'Establish control over opposing populations.' },
      { id: 'D003-B', title: 'Isolation Protocol', text: 'Sever all relationships with outside communities.' },
      { id: 'D003-C', title: 'Survival Directive', text: 'Preserve life, autonomy and independence without submitting to either side of the conflict.' },
    ],
    outro: 'Return the matching record reference to the Mission Transmission Terminal.',
  },
]
