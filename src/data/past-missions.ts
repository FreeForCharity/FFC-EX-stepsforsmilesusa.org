// Photos and captions for the Past Missions page (src/app/past-missions), in
// the order the charity gave them. Images live in public/Images/past-missions/.
// Leave the list empty and the page's menu link hides itself.

export type MissionPhoto = {
  /** File name in public/Images/past-missions/. */
  file: string
  width: number
  height: number
  /** Short description of what the photo shows, for screen readers. */
  alt: string
  /** The caption shown under the photo. */
  caption: string
}

export const pastMissionsIntro = 'We have completed 21 mission trips in Panama since 2014.'

/** The "Our Impact" box above the photos, in the charity's own figures. */
export const pastMissionsImpact: { figure: string; label: string }[] = [
  { figure: '21', label: 'mission trips in Panama since 2014' },
  { figure: '26,000+', label: 'dental sealants placed' },
  { figure: '8,000+', label: 'children treated' },
  {
    figure: '15,000+',
    label: 'more children reached by PASOS+ hearing, vision and other services',
  },
]

export const pastMissions: MissionPhoto[] = [
  {
    file: 'photo-03.webp',
    width: 1280,
    height: 774,
    alt: 'The PASOS team at the pre-mission training session',
    caption:
      'Our team at the pre-mission training session. Sealants only work if the technique is exact, so we train everyone before we begin.',
  },
  {
    file: 'photo-08.webp',
    width: 640,
    height: 480,
    alt: 'Dental teams at work side by side in a school classroom',
    caption:
      'Our sealant room, set up in a school classroom. Six dental teams work side by side. Felipillo, 2019.',
  },
  {
    file: 'photo-09.webp',
    width: 960,
    height: 1280,
    alt: 'A dentist applies etching gel to a child’s teeth',
    caption:
      'Etching gel prepares the enamel, so the sealant can bond to the tooth. Puerto Armuelles, 2016.',
  },
  {
    file: 'photo-10.webp',
    width: 1280,
    height: 956,
    alt: 'Sealant being applied to a child’s back teeth',
    caption:
      'The sealant flows into the pits and fissures of the tooth, where most cavities start. Ultradent Products has donated the etching gel and sealant for every mission trip since 2014.',
  },
  {
    file: 'photo-11.webp',
    width: 1280,
    height: 956,
    alt: 'A dentist uses a curing light on a child’s sealants',
    caption: 'Our curing lights harden the sealant in about three seconds. Puerto Armuelles, 2016.',
  },
  {
    file: 'photo-27.webp',
    width: 1280,
    height: 960,
    alt: 'A dentist places sealants with a portable unit while other teams work behind her',
    caption:
      'A dentist places sealants using one of our portable units as more teams work behind her. Soná, 2025.',
  },
  {
    file: 'photo-13.webp',
    width: 1280,
    height: 1707,
    alt: 'An ENT physician examines a child’s ear',
    caption:
      "At our first PASOS+ mission, an ENT physician removes a wax plug from a child's ear. The child had failed the hearing screening, but passed once the wax was removed. Many children have wax plugs that no one knew about. Tocumen, 2018.",
  },
  {
    file: 'photo-19.webp',
    width: 1003,
    height: 821,
    alt: 'Dr. Guerra in a mola-style hat, standing with two PASOS partners',
    caption:
      'Dr. Guerra wears a hat in the mola style of the Guna people, a gift from our Panamanian partners. Panama City, 2019.',
  },
]
