import {
  ArrowRight,
  Building2,
  Cloud,
  Database,
  MapPin,
  Server,
  Shield,
  WifiOff,
} from 'lucide-react'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { OptimizedImage } from '../OptimizedImage'
import { useLanguage } from '../../i18n'
import { Reveal } from '../Reveal'
import { useConsultation } from './useConsultation'

const options = [
  {
    key: 'saudi',
    icon: MapPin,
    image: '/assets/home-section/deploy-saudi.webp',
  },
  {
    key: 'onprem',
    icon: Server,
    image: '/assets/home-section/deploy-onprem.webp',
  },
  {
    key: 'cloud',
    icon: Cloud,
    image: '/assets/home-section/deploy-cloud.webp',
  },
  {
    key: 'air',
    icon: WifiOff,
    image: '/assets/home-section/deploy-airgap.webp',
  },
] as const

const benefits = [
  { key: '1', icon: Building2 },
  { key: '2', icon: Database },
  { key: '3', icon: Shield },
] as const

/** Premium Private AI Deployment — four infrastructure visuals + vertical selector. */
export function HomeDeployment() {
  const { t } = useLanguage()
  const consult = useConsultation()
  const [active, setActive] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = options[active]
  const CurrentIcon = current.icon

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % options.length
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      next = (index - 1 + options.length) % options.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = options.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="deployment" className="hp-section hp-dark hp-anchor">
      <div className="hp-dark-grid bg-grid" aria-hidden="true" />
      <div className="section-shell relative">
        <Reveal className="max-w-3xl">
          <p className="hp-eyebrow hp-eyebrow--light">{t('hp.deploy.eyebrow')}</p>
          <h2 className="hp-title hp-title--light">{t('hp.deploy.title')}</h2>
          <p className="hp-sub hp-sub--light">{t('hp.deploy.subtitle')}</p>
        </Reveal>

        <Reveal delay={80} className="mt-12 grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-stretch lg:gap-10">
          <div className="hp-deploy-media">
            <OptimizedImage
              key={current.image}
              src={current.image}
              alt={t(`hp.deploy.opt.${current.key}.imageAlt`)}
              kind="card"
              width={1200}
              height={900}
              className="hp-deploy-img"
              sizes="(max-width: 1024px) 100vw, 52vw"
              loading={active === 0 ? 'eager' : 'lazy'}
            />
            <div className="hp-deploy-media-caption">
              <CurrentIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{t(`hp.deploy.opt.${current.key}.title`)}</span>
            </div>
          </div>

          <div className="hp-deploy-side">
            <div
              className="hp-deploy-options"
              role="tablist"
              aria-label={t('hp.deploy.aria')}
              aria-orientation="vertical"
            >
              {options.map((item, index) => {
                const Icon = item.icon
                const selected = index === active
                return (
                  <button
                    key={item.key}
                    ref={(el) => {
                      tabRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${item.key}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    className={`hp-deploy-option${selected ? ' is-on' : ''}`}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                  >
                    <span className="hp-deploy-option-icon">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="hp-deploy-option-title">
                      {t(`hp.deploy.opt.${item.key}.title`)}
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              role="tabpanel"
              id={`${baseId}-panel`}
              aria-labelledby={`${baseId}-tab-${current.key}`}
              className="hp-deploy-detail"
              key={current.key}
            >
              <div className="hp-deploy-detail-head">
                <CurrentIcon className="h-4 w-4 text-[color:var(--hp-sky)]" strokeWidth={1.75} aria-hidden="true" />
                <h3>{t(`hp.deploy.opt.${current.key}.title`)}</h3>
              </div>
              <p className="hp-deploy-detail-body">{t(`hp.deploy.opt.${current.key}.body`)}</p>
              <p className="hp-deploy-detail-fit">
                <span className="hp-kicker block text-[color:var(--hp-sky)]">{t('hp.deploy.fit')}</span>
                <span>{t(`hp.deploy.opt.${current.key}.fit`)}</span>
              </p>
              <button type="button" onClick={consult.open} className="btn-cta group mt-6 w-full sm:w-fit">
                {t('hp.deploy.cta')}
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal className="hp-deploy-benefits">
          <ul className="hp-deploy-benefit-list">
            {benefits.map(({ key, icon: Icon }) => (
              <li key={key} className="hp-deploy-benefit">
                <span className="hp-deploy-benefit-icon">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <span className="hp-deploy-benefit-title">{t(`hp.deploy.control.${key}.title`)}</span>
                  <span className="hp-deploy-benefit-body">{t(`hp.deploy.control.${key}.body`)}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      {consult.modal}
    </section>
  )
}
