import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n'
import { OptimizedImage } from './OptimizedImage'
import { ProofStrip } from './ProofStrip'
import { useConsultation } from './home/useConsultation'

const INTERVAL_MS = 4800

const SLIDES = [
  {
    id: 'network',
    photoClass: 'is-network',
    image: '/assets/home-section/hero-private-enterprise.jpg',
    primaryHref: '/private-ai-platform',
  },
  {
    id: 'ops',
    photoClass: 'is-ops',
    image: '/assets/home-section/hero-data-control.jpg',
    primaryHref: '#deployment',
  },
  {
    id: 'people',
    photoClass: 'is-people',
    image: '/assets/home-section/hero-saudi-workforce.jpg',
    primaryHref: '#approach',
  },
] as const

export function Hero() {
  const { t } = useLanguage()
  const consult = useConsultation()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (paused || reduceMotion.current) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [paused, index])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || reduceMotion.current) return

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect()
      const px = ((event.clientX - rect.left) / rect.width - 0.5) * 24
      const py = ((event.clientY - rect.top) / rect.height - 0.5) * 16
      stage.style.setProperty('--hp-px', px.toFixed(2))
      stage.style.setProperty('--hp-py', py.toFixed(2))
    }

    const onLeave = () => {
      stage.style.setProperty('--hp-px', '0')
      stage.style.setProperty('--hp-py', '0')
    }

    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const slide = SLIDES[index]
  const liveLabel = t(`hero.slide.${slide.id}.live`)

  return (
    <>
      <section
        className={`gh-hero${paused ? ' is-paused' : ''}`}
        aria-roledescription="carousel"
        aria-label={t('hero.carousel.aria')}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false)
          }
        }}
      >
        <div className="gh-hero-stage" ref={stageRef}>
          {SLIDES.map((item, i) => (
            <OptimizedImage
              key={item.id}
              src={item.image}
              alt=""
              kind="hero"
              sizes="100vw"
              width={1920}
              height={1080}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
              className={`gh-hero-photo ${item.photoClass}${i === index ? ' is-on' : ''}`}
              aria-hidden={i !== index}
            />
          ))}

          <div className="gh-hero-veil" aria-hidden="true" />

          <div className="gh-hero-swell" aria-hidden="true">
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d="M0,78 C240,118 480,28 720,62 C960,96 1200,36 1440,72 L1440,120 L0,120 Z" />
            </svg>
          </div>
        </div>

        <div className="section-shell gh-hero-copy">
          <div className="gh-hero-copy-inner">
            <p className="gx-live gx-live-on-light">
              <span className="gx-live-dot" aria-hidden="true" />
              {liveLabel}
            </p>

            <h1 className="gh-hero-title" aria-live="polite">
              {SLIDES.map((item, i) => (
                <span
                  key={item.id}
                  className={i === index ? 'is-on' : undefined}
                  aria-hidden={i !== index}
                >
                  <em>{t(`hero.slide.${item.id}.title.1`)}</em>
                  <em>{t(`hero.slide.${item.id}.title.2`)}</em>
                </span>
              ))}
            </h1>

            <p className="gh-hero-lead" aria-live="polite">
              {t(`hero.slide.${slide.id}.lead`)}
            </p>

            <div className="gh-hero-actions">
              <a href={slide.primaryHref} className="btn-cta sm:text-base">
                {t(`hero.slide.${slide.id}.ctaPrimary`)}
              </a>
              <button type="button" className="gh-hero-secondary" onClick={consult.open}>
                {t(`hero.slide.${slide.id}.ctaSecondary`)}
              </button>
            </div>

            <div
              className="gh-hero-tabs"
              role="tablist"
              aria-label={t('hero.carousel.tabs')}
            >
              {SLIDES.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={`gh-hero-tab${i === index ? ' is-on' : ''}`}
                  onClick={() => setIndex(i)}
                >
                  {t(`hero.slide.${item.id}.tab`)}
                  <i className="gh-hero-tab-bar" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="gx-wave" aria-hidden="true">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="gx-wave-layer gx-wave-slow"
          >
            <path
              d="M0,70 C220,120 480,10 720,54 C980,98 1220,18 1440,62 L1440,120 L0,120 Z"
              fill="rgba(56, 189, 248, 0.22)"
            />
          </svg>
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="gx-wave-layer gx-wave-fast"
          >
            <path
              d="M0,44 C260,4 520,102 720,58 C940,16 1180,92 1440,40 L1440,120 L0,120 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        {consult.modal}
      </section>

      <ProofStrip />
    </>
  )
}
