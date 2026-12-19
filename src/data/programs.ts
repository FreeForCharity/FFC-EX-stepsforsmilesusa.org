// The charity's own programs, shown in the home page's "Our Programs" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title; the
// description is one or two plain sentences.

export type Program = {
  title: string
  description: string
}

// Empty in the template: the site build (701) and the refill run (708) write
// the charity's programs from its application.
export const programs: Program[] = [
  {
    title: 'PASOS Panama',
    description:
      "A school-based dental sealant program, run with the Lions Club de Balboa and Panama's Ministry of Health. Since 2014, teams have reached 63 schools and more than 8,000 children.",
  },
  {
    title: 'PASOS+',
    description:
      'Led by the Lions Club de Balboa since 2018, PASOS+ adds hearing and vision screening at many missions, so children are seen for more than their teeth in a single visit.',
  },
  {
    title: 'PASOS Honduras',
    description:
      'Our first Honduras mission is planned for August 2027 in Yoro, bringing the PASOS model to a second country.',
  },
]

/** Programs with a title; the section and its nav link key off this list. */
export const configuredPrograms: Program[] = programs.filter(
  (program) => typeof program.title === 'string' && program.title.trim().length > 0
)
