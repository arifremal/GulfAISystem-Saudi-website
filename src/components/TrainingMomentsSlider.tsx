import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'
import { useLanguage } from '../i18n'
import { useCarousel } from './home/useCarousel'

/**
 * Every image dropped into `src/assets/ai training pics/` is picked up automatically
 * and shown as a slide — no code change needed when more photos are added.
 */
const uploadedPhotos = Object.values(
  import.meta.glob<string>('../assets/ai training pics/*.{jpg,jpeg,png,webp}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)

/** Curated photos that already have written captions. */
const CAPTIONED = [
  { key: 2 as const, src: '/assets/training/training-talent-group.webp', position: 'center 20%' },
  {
    key: 3 as const,
    src: '/assets/training/training-collaboration-board.webp',
    position: 'center 32%',
  },
  { key: 4 as const, src: '/assets/training/training-professionals.webp', position: 'center 30%' },
  { key: 1 as const, src: '/assets/training/training-session-collab.webp', position: 'center center' },
]

type Slide = {
  src: string
  position: string
  title: string
  body: string
  alt: string
}

export function TrainingMomentsSlider() {
  const { t } = useLanguage()

  const slides: Slide[] = [
    ...CAPTIONED.map((item) => ({
      src: item.src,
      position: item.position,
      title: t(`trainingPage.moments.${item.key}.title`),
      body: t(`trainingPage.moments.${item.key}.body`),
      alt: t(`trainingPage.moments.${item.key}.alt`),
    })),
    ...uploadedPhotos.map((src, i) => ({
      src,
      position: 'center 35%',
      title: t('trainingPage.moments.extra.title'),
      body: t('trainingPage.moments.extra.body'),
      alt: t('trainingPage.moments.extra.alt', { n: i + 1 }),
    })),
  ]

  const carousel = useCarousel(slides.length)
  const total = slides.length

  // Only fetch the current, next and previous slides; keep anything already seen.
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0, 1, Math.max(0, slides.length - 1)]))
  useEffect(() => {
    setLoaded((prev) => {
      const wanted = [carousel.index, (carousel.index + 1) % total, (carousel.index - 1 + total) % total]
      if (wanted.every((n) => prev.has(n))) return prev
      return new Set([...prev, ...wanted])
    })
  }, [carousel.index, total])

  return (
    <section
      ref={carousel.hostRef}
      className="tp-slider"
      aria-roledescription="carousel"
      aria-label={t('trainingPage.moments.slider.aria')}
      style={{ '--hp-interval': '6s' } as CSSProperties}
      {...carousel.hostProps}
      {...carousel.swipeProps}
    >
      <div className="tp-slider-stage" aria-live={carousel.paused ? 'polite' : 'off'}>
        {slides.map((slide, i) => {
          const active = i === carousel.index
          return (
            <figure
              key={slide.src}
              className={`tp-slide${active ? ' is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={t('hero.carousel.slide', { n: i + 1, total })}
              aria-hidden={!active}
            >
              <img
                src={loaded.has(i) ? slide.src : undefined}
                alt=""
                aria-hidden="true"
                className="tp-slide-backdrop"
                decoding="async"
              />
              <img
                src={loaded.has(i) ? slide.src : undefined}
                alt={slide.alt}
                className="tp-slide-img"
                style={{ objectPosition: slide.position }}
                decoding="async"
              />
              <figcaption className="tp-slide-caption">
                <span className="tp-slide-title">{slide.title}</span>
                <span className="tp-slide-body">{slide.body}</span>
              </figcaption>
            </figure>
          )
        })}

        <button
          type="button"
          onClick={carousel.prev}
          className="tp-slider-nav tp-slider-prev"
          aria-label={t('trainingPage.moments.slider.prev')}
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={carousel.next}
          className="tp-slider-nav tp-slider-next"
          aria-label={t('trainingPage.moments.slider.next')}
        >
          <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>

      <div className="tp-slider-bar">
        <span className="tp-slider-count" aria-hidden="true">
          {String(carousel.index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <span className="tp-slider-dots">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => carousel.go(i)}
              aria-label={t('hero.carousel.slide', { n: i + 1, total })}
              aria-current={i === carousel.index ? 'true' : undefined}
              className="tp-slider-dot"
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

        <button
          type="button"
          onClick={carousel.togglePlay}
          className="tp-slider-play"
          aria-label={
            carousel.userPaused
              ? t('trainingPage.moments.slider.play')
              : t('trainingPage.moments.slider.pause')
          }
        >
          {carousel.userPaused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  )
}
