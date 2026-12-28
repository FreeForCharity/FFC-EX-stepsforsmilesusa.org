import type { Metadata } from 'next'
import Image from 'next/image'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import { assetPath } from '@/lib/assetPath'
import { pageMetadata } from '@/lib/page-metadata'
import { siteConfig } from '@/lib/site.config'
import { pastMissions, pastMissionsImpact, pastMissionsIntro } from '@/data/past-missions'

const PAGE_NAME = 'Past Missions'
const CANONICAL_PATH = '/past-missions'

export const metadata: Metadata = pageMetadata({
  title: PAGE_NAME,
  description: `Photos from ${siteConfig.name} mission trips in Panama, from training to sealants.`,
  canonical: CANONICAL_PATH,
})

/** The charity's mission photos with short captions (src/data/past-missions.ts). */
export default function PastMissions() {
  return (
    <div className="ffc-container py-16">
      <BreadcrumbSchema name={PAGE_NAME} path={CANONICAL_PATH} />
      <div className="max-w-4xl mx-auto">
        <h1 className="font-[var(--font-faustina)] text-[3rem] leading-[3.75rem] mb-6">
          {PAGE_NAME}
        </h1>
        <p className="text-[1.25rem] leading-[1.875rem] mb-10 lato-font">{pastMissionsIntro}</p>
        {pastMissionsImpact.length > 0 && (
          <section
            aria-labelledby="our-impact-heading"
            className="mb-14 rounded-[20px] border-[5px] border-[#7e1726] p-8"
          >
            <h2
              id="our-impact-heading"
              className="font-[var(--font-faustina)] text-[2rem] leading-[2.5rem] mb-6"
            >
              Our Impact
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2">
              {pastMissionsImpact.map((item) => (
                <li key={item.label} className="lato-font">
                  <span className="block text-[2.25rem] font-[700] leading-[2.75rem] text-[#1b314c]">
                    {item.figure}
                  </span>
                  <span className="block text-[1.125rem] leading-[1.625rem]">{item.label}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <ul className="space-y-14">
          {pastMissions.map((photo) => (
            <li key={photo.file}>
              <figure>
                <Image
                  src={assetPath(`/Images/past-missions/${photo.file}`)}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="mx-auto h-auto w-full max-h-[80vh] object-contain rounded-[20px]"
                  loading="lazy"
                />
                <figcaption className="mt-4 text-[1.125rem] leading-[1.75rem] lato-font">
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
