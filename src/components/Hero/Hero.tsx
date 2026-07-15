import Image from 'next/image'
import Link from 'next/link'
import { globals } from '@/lib/dal'

export default async function HeroSection() {
  const result = await globals.getHero()

  if (!result.success || !result.data) {
    return null
  }

  const hero = result.data
  const imageUrl = hero.profile?.profileImage?.url
  const resumeUrl = hero.secondaryButton?.resume?.url

  return (
    <section className="section">
      <div className="container">
        <div className="flex min-h-[80vh] flex-col items-center gap-12 lg:flex-row lg:justify-between">
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            <p className="text-lg text-[var(--color-text-secondary)]">
              {hero.content?.greeting}
            </p>

            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {hero.content?.name}
            </h1>

            <p className="mt-4 text-xl font-medium text-[var(--color-primary)] sm:text-2xl">
              {hero.content?.designation}
            </p>

            <p className="mt-6 leading-relaxed text-[var(--color-text-secondary)]">
              {hero.content?.description}
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              {hero.primaryButton?.link && hero.primaryButton?.text && (
                <Link
                  href={hero.primaryButton.link}
                  className="btn btn-primary"
                >
                  {hero.primaryButton.text}
                </Link>
              )}

              {hero.secondaryButton?.text && resumeUrl && (
                <Link
                  href={resumeUrl}
                  download
                  className="btn btn-secondary"
                >
                  {hero.secondaryButton.text}
                </Link>
              )}
            </div>
          </div>

          <div className="shrink-0">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={hero.content?.name || 'Profile Image'}
                width={400}
                height={400}
                priority
                className="h-64 w-64 rounded-full border-4 border-[var(--color-border)] object-cover shadow-2xl sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96"
              />
            ) : (
              <div className="flex h-64 w-64 items-center justify-center rounded-full bg-[var(--color-surface)] text-6xl font-bold text-[var(--color-text)] sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96">
                {hero.content?.name?.charAt(0)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
