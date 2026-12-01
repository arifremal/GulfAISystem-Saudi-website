import { Calendar, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { OptimizedImage } from '../OptimizedImage'
import { Reveal } from '../Reveal'
import { useLanguage } from '../../i18n'
import { useConsultation } from './useConsultation'

const DELIVERY_IMAGE = '/assets/about/2030.png'

const CARDS = [
  { key: 'expertise', icon: Sparkles },
  { key: 'saudi', icon: MapPin },
  { key: 'people', icon: ShieldCheck },
] as const

function KingdomMark({ label }: { label: string }) {
  return (
    <div className="hp-why-ksa" aria-label={label}>
      <svg viewBox="0 0 28 28" className="h-7 w-7" aria-hidden="true">
        <circle cx="14" cy="14" r="12.5" fill="none" stroke="#1447E6" strokeWidth="1.35" />
        <path
          d="M14 5.2c2.1 2 3.4 4.5 3.4 7.1 0 3.1-1.6 5.7-3.4 7.6-1.8-1.9-3.4-4.5-3.4-7.6 0-2.6 1.3-5.1 3.4-7.1z"
          fill="#1447E6"
        />
        <path d="M8.2 14.4h11.6" stroke="#1447E6" strokeWidth="1.15" />
      </svg>
      <span>{label}</span>
    </div>
  )
}

/** Saudi Enterprise Delivery — Vision-inspired premium layout, delivery content. */
export function HomeWhy() {
  const { t } = useLanguage()
  const consult = useConsultation()

  return (
    <section className="hp-section bg-white" aria-labelledby="hp-why-heading">
      <div className="section-shell">
        <Reveal>
          <div className="hp-v2030">
            <div className="hp-v2030-grid">
              <div className="hp-v2030-media">
                <OptimizedImage
                  src={DELIVERY_IMAGE}
                  alt={t('hp.why.imageAlt')}
                  kind="card"
                  width={1200}
                  height={900}
                  className="hp-v2030-img"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>

              <div className="hp-v2030-copy">
                <span className="hp-v2030-badge hp-v2030-badge--blue">
                  <span className="hp-v2030-dot" aria-hidden="true" />
                  {t('hp.why.eyebrow')}
                </span>

                <h2 id="hp-why-heading" className="hp-v2030-title hp-v2030-title--wide">
                  {t('hp.why.title')}
                </h2>

                <p className="hp-v2030-sub">{t('hp.why.subtitle')}</p>

                <button type="button" onClick={consult.open} className="hp-v2030-cta hp-v2030-cta--brand group">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {t('hp.why.cta')}
                </button>

                <ul className="hp-v2030-pillars">
                  {CARDS.map(({ key, icon: Icon }) => (
                    <li key={key} className="hp-v2030-pillar">
                      <span className="hp-v2030-pillar-icon hp-v2030-pillar-icon--blue">
                        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-[color:var(--hp-ink)]">
                          {t(`hp.why.${key}.title`)}
                        </span>
                        <span className="mt-1.5 block text-xs leading-relaxed text-brand-muted">
                          {t(`hp.why.${key}.body`)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hp-v2030-foot">
              <p className="m-0 text-sm font-semibold tracking-wide text-[color:var(--hp-ink)]">
                {t('hp.why.brand')}
              </p>
              <span className="hp-v2030-foot-rule" aria-hidden="true" />
              <KingdomMark label={t('hp.why.ksa')} />
            </div>
          </div>
        </Reveal>
      </div>
      {consult.modal}
    </section>
  )
}
