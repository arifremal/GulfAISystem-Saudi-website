import { ArrowRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { BUSINESS_NETWORKING_EVENT_PATH } from '../../data/events'
import { useLanguage } from '../../i18n'
import { OptimizedImage } from '../OptimizedImage'
import { useCarousel } from './useCarousel'

/** Real photos from the Building AI Partnerships event; none are used in the hero. */
const photos = [
  { src: '/assets/about/gulf-event/IMG-20260805-WA0071.jpg', position: '50% 40%' },
  { src: '/assets/about/gulf-event/IMG-20260805-WA0115.jpg', position: '50% 45%' },
  { src: '/assets/about/gulf-event/IMG-20260805-WA0040.jpg', position: '50% 50%' },
] as const

export function EventSlider() {
  const { t } = useLanguage()
  const carousel = useCarousel(photos.length)

  return (
    <figure
      ref={carousel.hostRef}
      className="hp-event"
      aria-roledescription="carousel"
      aria-label={t('hp.why.photo.caption')}
      style={{ '--hp-interval': '6s' } as CSSProperties}
      {...carousel.hostProps}
      {...carousel.swipeProps}
    >
      {photos.map((photo, i) => (
        <OptimizedImage
          key={photo.src}
          src={photo.src}
          alt={t(`hp.why.photo.${i + 1}.alt`)}
          kind="gallery"
          sizes="(min-width: 1024px) 38vw, 100vw"
          width={1200}
          height={1600}
          aria-hidden={i !== carousel.index}
          className={`hp-event-img${i === carousel.index ? ' is-active' : ''}`}
          style={{ objectPosition: photo.position }}
        />
      ))}
      <figcaption className="hp-event-caption">
        <span className="block text-[0.9375rem] font-semibold leading-snug">{t('hp.why.photo.caption')}</span>
        <span className="mt-2 flex items-center justify-between gap-4">
          <a
            href={BUSINESS_NETWORKING_EVENT_PATH}
            className="group inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[color:var(--hp-sky)]"
          >
            {t('hp.why.photo.link')}
            <ArrowRight
              className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <span className="hp-event-dots">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => carousel.go(i)}
                aria-label={t('hero.carousel.slide', { n: i + 1, total: photos.length })}
                aria-current={i === carousel.index ? 'true' : undefined}
                className="hp-event-dot"
              >
                {i === carousel.index ? (
                  <i
                    className="hp-prog"
                    onAnimationEnd={carousel.next}
                    style={{ animationPlayState: carousel.paused ? 'paused' : 'running' }}
                  />
                ) : null}
              </button>
            ))}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}
