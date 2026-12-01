import { ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { industries } from '../../data/content'
import { useLanguage } from '../../i18n'
import { OptimizedImage } from '../OptimizedImage'
import { Reveal } from '../Reveal'

const INDUSTRY_IMAGES: Record<(typeof industries)[number]['id'], string> = {
  construction: '/assets/home-section/industry-construction.webp',
  logistics: '/assets/home-section/industry-logistics.webp',
  healthcare: '/assets/home-section/industry-healthcare.webp',
  manufacturing: '/assets/home-section/industry-manufacturing.webp',
  retail: '/assets/home-section/industry-retail.webp',
  professional: '/assets/home-section/industry-professional.webp',
}

/** All Saudi industries — 3×2 card grid on desktop, swipeable slider on mobile. */
export function HomeIndustries() {
  const { t } = useLanguage()
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const onScroll = () => {
    const track = trackRef.current
    const first = track?.firstElementChild as HTMLElement | null
    if (!track || !first) return
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || '0')
    const next = Math.round(Math.abs(track.scrollLeft) / step)
    setActive(Math.min(industries.length - 1, Math.max(0, next)))
  }

  const goTo = (index: number) => {
    const track = trackRef.current
    const card = track?.children[index] as HTMLElement | undefined
    if (!track || !card) return
    card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
  }

  return (
    <section id="industries" className="hp-section bg-white">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="hp-eyebrow justify-center">{t('hp.industries.eyebrow')}</p>
          <h2 className="hp-title">{t('hp.industries.title')}</h2>
          <p className="hp-sub mx-auto">{t('hp.industries.subtitle')}</p>
        </Reveal>

        <div
          className="hp-ind-grid"
          ref={trackRef}
          onScroll={onScroll}
          role="group"
          aria-label={t('hp.industries.aria')}
        >
          {industries.map((item, index) => {
            const title = t(`hp.industries.${item.id}.title`)
            return (
              <Reveal key={item.id} delay={index * 50} className="h-full">
                <article className="hp-ind-card">
                  <div className="hp-ind-media">
                    <OptimizedImage
                      src={INDUSTRY_IMAGES[item.id]}
                      alt=""
                      kind="card"
                      width={800}
                      height={520}
                      className="hp-ind-img"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="hp-ind-body">
                    <h3 className="hp-ind-name">{title}</h3>
                    <p className="hp-ind-desc">{t(`hp.industries.${item.id}.apps`)}</p>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hp-ind-cta group"
                      aria-label={t('hp.industries.visit', { title })}
                    >
                      {t('hp.industries.cta')}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="hp-ind-dots" aria-hidden="true">
          {industries.map((item, index) => (
            <button
              key={item.id}
              type="button"
              tabIndex={-1}
              className={`hp-ind-dot${index === active ? ' is-on' : ''}`}
              onClick={() => goTo(index)}
            />
          ))}
        </div>

        <Reveal>
          <p className="hp-closing mx-auto text-center">{t('hp.industries.closing')}</p>
        </Reveal>
      </div>
    </section>
  )
}
