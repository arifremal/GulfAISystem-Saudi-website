import { ArrowRight } from 'lucide-react'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { OptimizedImage } from '../OptimizedImage'
import { useLanguage } from '../../i18n'
import { Reveal } from '../Reveal'

const examples = [
  {
    id: 'knowledge',
    image: '/assets/services/service-agents-2.png',
    href: '/private-ai-platform',
  },
  {
    id: 'dashboard',
    image: '/assets/services/service-copilot-2.png',
    href: '/private-ai-platform#models',
  },
  {
    id: 'automation',
    image: '/assets/services/service-ops-how.png',
    href: '/ai-capabilities/operations-automation',
  },
  {
    id: 'documents',
    image: '/assets/home-section/action-documents.webp',
    href: '/ai-capabilities/operations-automation',
  },
] as const

/** Private AI in action — interactive enterprise use cases. */
export function HomeInAction() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = examples[active]

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = ['ArrowDown', 'ArrowRight']
    const back = ['ArrowUp', 'ArrowLeft']
    let next = index
    if (forward.includes(event.key)) next = (index + 1) % examples.length
    else if (back.includes(event.key)) next = (index - 1 + examples.length) % examples.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = examples.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="hp-section hp-bg-soft">
      <div className="section-shell">
        <Reveal className="max-w-3xl">
          <p className="hp-eyebrow">{t('hp.action.eyebrow')}</p>
          <h2 className="hp-title">{t('hp.action.title')}</h2>
          <p className="hp-sub">{t('hp.action.subtitle')}</p>
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <div
            role="tablist"
            aria-label={t('hp.action.aria')}
            className="hp-action-tabs"
          >
            {examples.map((item, index) => {
              const selected = index === active
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`hp-action-tab${selected ? ' is-on' : ''}`}
                >
                  <span className="hp-action-tab-n">{`0${index + 1}`}</span>
                  {t(`hp.action.${item.id}.title`)}
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${current.id}`}
            className="hp-action-panel"
          >
            <div className="hp-action-copy">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[color:var(--hp-ink)] sm:text-[1.75rem]">
                {t(`hp.action.${current.id}.title`)}
              </h3>
              <p className="mt-3 max-w-xl text-[0.975rem] leading-relaxed text-brand-muted">
                {t(`hp.action.${current.id}.summary`)}
              </p>
              <ul className="mt-6 grid gap-2.5">
                {(['p1', 'p2', 'p3'] as const).map((point) => (
                  <li
                    key={point}
                    className="text-sm leading-relaxed text-[color:var(--hp-ink)]/85 before:me-2 before:text-[color:var(--cta)] before:content-['–']"
                  >
                    {t(`hp.action.${current.id}.${point}`)}
                  </li>
                ))}
              </ul>
              <a
                href={current.href}
                className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--cta)]"
              >
                {t('hp.action.learn')}
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
            <div className="hp-action-media">
              <OptimizedImage
                key={current.image}
                src={current.image}
                alt=""
                kind="card"
                width={1200}
                height={800}
                className="hp-action-img"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </div>
          </div>
          <p className="hp-closing">{t('hp.action.closing')}</p>
        </Reveal>
      </div>
    </section>
  )
}
