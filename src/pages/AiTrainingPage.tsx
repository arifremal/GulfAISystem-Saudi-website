import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  Code2,
  Factory,
  GraduationCap,
  Megaphone,
  Package,
  Users,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ConsultationModal } from '../components/ConsultationModal'
import { OptimizedImage } from '../components/OptimizedImage'
import { PageSeo } from '../components/PageSeo'
import { Reveal } from '../components/Reveal'
import { TrainingMomentsSlider } from '../components/TrainingMomentsSlider'
import { useLanguage } from '../i18n'
import { SITE_ORIGIN, breadcrumbSchema } from '../lib/seo'
import './ai-training.css'

const PATH = '/ai-training'

const IMG = {
  hero: '/assets/services/service-copilot-1.webp',
  vision: '/assets/services/service-copilot-2.webp',
  intern: '/assets/services/service-ai-training-how.webp',
} as const

const DEGREE_KEYS = ['data', 'cs', 'eng', 'biz', 'fin', 'mkt', 'hr', 'log'] as const
const DEGREE_ICONS: LucideIcon[] = [
  BarChart3,
  Code2,
  Factory,
  Briefcase,
  Wallet,
  Megaphone,
  Users,
  Package,
]
const DEGREE_IMAGES: Record<(typeof DEGREE_KEYS)[number], string> = {
  data: '/assets/home-section/platform-dashboards.webp',
  cs: '/assets/services/service-agents-2.webp',
  eng: '/assets/home-section/industry-construction.webp',
  biz: '/assets/home-section/industry-professional.webp',
  fin: '/assets/home-section/action-documents.webp',
  mkt: '/assets/home-section/industry-retail.webp',
  hr: '/assets/home-section/hero-saudi-workforce.webp',
  log: '/assets/home-section/industry-logistics.webp',
}

const INTERN_ICONS: LucideIcon[] = [Briefcase, GraduationCap, Code2, Users]
const JOURNEY = [1, 2, 3, 4, 5] as const

function tk(path: string) {
  return `trainingPage.${path}`
}

function SectionMedia({
  src,
  alt,
  className = '',
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <OptimizedImage
        src={src}
        alt={alt}
        kind={priority ? 'banner' : 'card'}
        width={1600}
        height={900}
        className="absolute inset-0 h-full w-full object-cover"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </div>
  )
}

export function AiTrainingPage() {
  const { t } = useLanguage()
  const [consultOpen, setConsultOpen] = useState(false)
  const [activeDegree, setActiveDegree] = useState(0)
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const title = t(tk('meta.title'))
  const description = t(tk('meta.description'))
  const activeKey = DEGREE_KEYS[activeDegree]
  const ActiveIcon = DEGREE_ICONS[activeDegree]

  const schemas = useMemo(
    () => ({
      'training-breadcrumb-schema': breadcrumbSchema([
        { name: t('servicePage.shared.home'), path: '/' },
        { name: t('servicePage.shared.services'), path: '/#services' },
        { name: t(tk('hero.eyebrow')), path: PATH },
      ]),
      'training-service-schema': {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: t(tk('hero.title')),
        description,
        url: `${SITE_ORIGIN}${PATH}`,
        provider: {
          '@type': 'Organization',
          name: 'Gulf AI Systems',
          url: SITE_ORIGIN,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Saudi Arabia',
        },
      },
    }),
    [t, description],
  )

  const onDegreeKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
      next = (index + 1) % DEGREE_KEYS.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = (index - 1 + DEGREE_KEYS.length) % DEGREE_KEYS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = DEGREE_KEYS.length - 1
    else return
    event.preventDefault()
    setActiveDegree(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <main className="tp-page overflow-x-hidden bg-white">
      <PageSeo title={title} description={description} path={PATH} schemas={schemas} />

      {/* 1 — Hero (inner-page service hero pattern) */}
      <section className="relative min-h-[56vh] overflow-hidden md:min-h-[62vh]">
        <div className="absolute inset-0">
          <SectionMedia
            src={IMG.hero}
            alt={t(tk('hero.imageAlt'))}
            className="h-full w-full"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#020b1d]/58 via-[#0a1f4d]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020b1d]/48 via-transparent to-[#020b1d]/12" />

        <div className="relative mx-auto flex min-h-[56vh] max-w-7xl flex-col justify-end px-6 pb-12 pt-28 sm:justify-center sm:pb-16 md:min-h-[62vh] lg:px-8">
          <Reveal immediate className="max-w-3xl">
            <nav aria-label={t('servicePage.shared.breadcrumbAria')} className="mb-4">
              <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/65">
                <li>
                  <a href="/" className="transition hover:text-white">
                    {t('servicePage.shared.home')}
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#services" className="transition hover:text-white">
                    {t('servicePage.shared.services')}
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white/90">{t(tk('hero.eyebrow'))}</li>
              </ol>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
              {t(tk('hero.eyebrow'))}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {t(tk('hero.title'))}
            </h1>
            <p className="mt-3 text-lg font-semibold text-[#93c5fd]">{t(tk('hero.support'))}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
              {t(tk('hero.body'))}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {[1, 2, 3].map((n) => (
                <li
                  key={n}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm sm:text-sm"
                >
                  {t(tk(`hero.h${n}`))}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <button type="button" onClick={() => setConsultOpen(true)} className="btn-cta">
                {t(tk('hero.cta'))}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 — Vision (SplitBalance editorial) */}
      <section className="section-y relative overflow-hidden bg-white">
        <div className="section-shell grid items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal className="order-2 lg:order-1">
            <div className="relative h-full min-h-[18rem] overflow-hidden rounded-[1.5rem] border border-brand-secondary shadow-elegant sm:min-h-[22rem] lg:min-h-[26rem]">
              <SectionMedia
                src={IMG.vision}
                alt={t(tk('vision.imageAlt'))}
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </Reveal>
          <Reveal delay={80} className="order-1 flex flex-col justify-center lg:order-2">
            <p className="section-eyebrow">{t(tk('vision.eyebrow'))}</p>
            <h2 className="section-title">{t(tk('vision.title'))}</h2>
            <div className="mt-5 space-y-3 text-base leading-relaxed text-brand-muted">
              <p>{t(tk('vision.p1'))}</p>
              <p>{t(tk('vision.p2'))}</p>
              <p>{t(tk('vision.p3'))}</p>
            </div>
            <blockquote className="tp-quote">{t(tk('vision.quote'))}</blockquote>
          </Reveal>
        </div>
      </section>

      {/* 3 — Internship (outcomes + programme panel) */}
      <section className="section-y section-bg-soft relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid opacity-15 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        <div className="section-shell relative">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
            <Reveal>
              <div className="tp-intern-panel">
                <div className="tp-intern-panel-body">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                    {t(tk('intern.eyebrow'))}
                  </p>
                  <p className="tp-months mt-4">{t(tk('intern.badge'))}</p>
                  <p className="mt-2 text-sm font-medium text-[#93c5fd]">
                    {t(tk('intern.badgeSub'))}
                  </p>
                </div>
                <div className="tp-intern-media">
                  <SectionMedia
                    src={IMG.intern}
                    alt={t(tk('intern.imageAlt'))}
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="section-title">{t(tk('intern.title'))}</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-muted">
                {t(tk('intern.body'))}
              </p>

              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {[1, 2, 3, 4].map((n, index) => {
                  const Icon = INTERN_ICONS[index]
                  return (
                    <li key={n} className="flex gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#1447E6] to-[#0065d2] text-white shadow-[0_12px_28px_-14px_rgba(20,71,230,0.7)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[0.65rem] font-bold tracking-[0.14em] text-[#1447E6] uppercase">
                          0{n}
                        </p>
                        <h3 className="mt-1 text-base font-bold tracking-tight text-brand-primary">
                          {t(tk(`intern.${n}.title`))}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                          {t(tk(`intern.${n}.body`))}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-brand-muted">
                {t(tk('intern.eligibility'))}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3b — Training moments gallery (authentic photos) */}
      <section className="section-y section-bg-soft relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid opacity-15 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        <div className="section-shell relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="section-eyebrow">{t(tk('moments.eyebrow'))}</p>
            <h2 className="section-title mx-auto text-center">{t(tk('moments.title'))}</h2>
            <p className="section-subtitle mx-auto text-center">{t(tk('moments.body'))}</p>
          </Reveal>

          <Reveal delay={80} className="mt-10">
            <TrainingMomentsSlider />
          </Reveal>
        </div>
      </section>

      {/* 4 — Degree selector (deployment-style split) */}
      <section className="section-y section-bg-oa relative overflow-hidden">
        <div className="section-shell">
          <Reveal className="max-w-3xl">
            <p className="section-eyebrow">{t(tk('degree.eyebrow'))}</p>
            <h2 className="section-title">{t(tk('degree.title'))}</h2>
            <p className="section-subtitle max-w-2xl">{t(tk('degree.body'))}</p>
          </Reveal>

          <Reveal delay={80} className="tp-degree mt-10">
            <div
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${activeKey}`}
              className="tp-degree-feature"
            >
              <OptimizedImage
                key={DEGREE_IMAGES[activeKey]}
                src={DEGREE_IMAGES[activeKey]}
                alt={t(tk(`degree.${activeKey}.title`))}
                kind="card"
                width={1200}
                height={900}
                className="tp-degree-feature-img"
                sizes="(max-width: 1024px) 100vw, 52vw"
                loading={activeDegree === 0 ? 'eager' : 'lazy'}
              />
              <div className="tp-degree-feature-scrim" aria-hidden="true" />
              <div className="tp-degree-feature-content">
                <p className="tp-degree-feature-index">{`0${activeDegree + 1}`}</p>
                <div className="tp-degree-feature-icon">
                  <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="tp-degree-feature-title">
                  {t(tk(`degree.${activeKey}.title`))}
                </h3>
                <p className="tp-degree-feature-body">
                  {t(tk(`degree.${activeKey}.body`))}
                </p>
              </div>
            </div>

            <div
              className="tp-degree-list"
              role="tablist"
              aria-label={t(tk('degree.eyebrow'))}
              aria-orientation="vertical"
            >
              {DEGREE_KEYS.map((key, i) => {
                const Icon = DEGREE_ICONS[i]
                const selected = activeDegree === i
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${key}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    ref={(el) => {
                      tabRefs.current[i] = el
                    }}
                    className={`tp-degree-item ${selected ? 'is-active' : ''}`}
                    onClick={() => setActiveDegree(i)}
                    onKeyDown={(e) => onDegreeKeyDown(e, i)}
                  >
                    <span className="tp-degree-item-icon">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="tp-degree-item-copy">
                      <span className="tp-degree-item-title">
                        {t(tk(`degree.${key}.title`))}
                      </span>
                      <span className="tp-degree-item-hint">
                        {t(tk(`degree.${key}.body`))}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 — Learning journey (HomeApproach hp-journey) */}
      <section className="hp-section bg-white">
        <div className="section-shell">
          <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <p className="hp-eyebrow">{t(tk('journey.eyebrow'))}</p>
              <h2 className="hp-title">{t(tk('journey.title'))}</h2>
            </div>
            <p className="text-[1.0625rem] leading-relaxed text-brand-muted lg:col-span-5">
              {t(tk('journey.body'))}
            </p>
          </Reveal>

          <ol className="hp-journey">
            {JOURNEY.map((n, index) => (
              <Reveal as="li" key={n} delay={index * 70} className="hp-journey-step">
                <span className="hp-journey-index" aria-hidden="true">
                  {`0${n}`}
                </span>
                <span className="hp-journey-rail" aria-hidden="true" />
                <div className="hp-journey-card">
                  <h3 className="text-[1.0625rem] font-semibold text-[color:var(--hp-ink)]">
                    {t(tk(`journey.${n}.title`))}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {t(tk(`journey.${n}.body`))}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 — Broader offerings (two premium panels) */}
      <section className="section-y section-bg-oa relative overflow-hidden">
        <div className="section-shell">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="section-eyebrow">{t(tk('offer.eyebrow'))}</p>
            <h2 className="section-title mx-auto text-center">{t(tk('offer.title'))}</h2>
            <p className="section-subtitle mx-auto text-center">{t(tk('offer.body'))}</p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <article className="tp-offer">
                <div className="flex items-center gap-3">
                  <span className="tp-offer-icon">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1447E6]">
                    {t(tk('offer.a.kicker'))}
                  </p>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-brand-primary">
                  {t(tk('offer.a.title'))}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {t(tk('offer.a.body'))}
                </p>
              </article>
            </Reveal>
            <Reveal delay={80}>
              <article className="tp-offer tp-offer-alt">
                <div className="flex items-center gap-3">
                  <span className="tp-offer-icon">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1447E6]">
                    {t(tk('offer.b.kicker'))}
                  </p>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-brand-primary">
                  {t(tk('offer.b.title'))}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                  {t(tk('offer.b.body'))}
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7 — Closing vision (HomeFinalCta pattern) */}
      <section className="bg-white px-4 pb-16 pt-4 sm:px-6 lg:px-8 lg:pb-24">
        <Reveal className="hp-final mx-auto max-w-[80rem]">
          <div className="hp-final-inner">
            <p className="hp-final-eyebrow">{t(tk('final.eyebrow'))}</p>
            <h2 className="hp-final-title">{t(tk('final.title'))}</h2>
            <p className="hp-final-body">{t(tk('final.body'))}</p>
            <p className="mt-5 text-base font-semibold text-white/95 sm:text-lg">
              {t(tk('final.close'))}
            </p>
            <div className="hp-final-actions">
              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="hp-final-btn-primary group"
              >
                {t(tk('final.cta'))}
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </main>
  )
}
