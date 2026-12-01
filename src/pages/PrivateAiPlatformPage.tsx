import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { useConsultation } from '../components/home/useConsultation'
import { OptimizedImage } from '../components/OptimizedImage'
import { PageSeo } from '../components/PageSeo'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../i18n'

const PLATFORM_PATH = '/private-ai-platform'
const HERO_IMAGE = '/assets/services/service-agents-1.png'
const JOHANA_IMAGE = '/assets/services/service-agents-2.png'

const MODEL_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const
const MODEL_IMAGES: Record<(typeof MODEL_KEYS)[number], string> = {
  '1': '/assets/platform/models/pulse.png',
  '2': '/assets/platform/models/johana.png',
  '3': '/assets/platform/models/orion.png',
  '4': '/assets/platform/models/atlas.png',
  '5': '/assets/platform/models/athena.png',
  '6': '/assets/platform/models/titan.png',
  '7': '/assets/platform/models/aurora.png',
  '8': '/assets/platform/models/hyperion.png',
  '9': '/assets/platform/models/astra.png',
}
const WHY_KEYS = ['1', '2', '3', '4'] as const
const ROUTE_KEYS = ['1', '2', '3', '4', '5', '6'] as const
const EXAMPLE_KEYS = ['1', '2', '3', '4', '5'] as const
const AGENT_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8'] as const
const DASH_KEYS = ['1', '2', '3', '4', '5', '6'] as const
const DEPLOY_KEYS = ['1', '2', '3', '4'] as const
const CONTROL_FLOW = ['1', '2', '3', '4'] as const
const CONTROL_LIST = ['1', '2', '3', '4', '5', '6'] as const
const INDUSTRY_KEYS = ['1', '2', '3', '4', '5', '6'] as const
const PATH_KEYS = ['1', '2', '3', '4', '5', '6'] as const
const JOHANA_POINTS = ['1', '2', '3', '4', '5', '6'] as const
const HERO_TAGS = ['1', '2', '3', '4'] as const

export function PrivateAiPlatformPage() {
  const { t } = useLanguage()
  const consult = useConsultation()

  return (
    <>
      <PageSeo
        title={t('platform.meta.title')}
        description={t('platform.meta.description')}
        path={PLATFORM_PATH}
      />
      <main>
        <section className="page-hero relative isolate min-h-[min(92svh,42rem)] overflow-hidden text-white">
          <OptimizedImage
            src={HERO_IMAGE}
            alt={t('platform.hero.alt')}
            kind="banner"
            sizes="100vw"
            width={1920}
            height={1080}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(7,17,35,0.88) 0%, rgba(7,17,35,0.72) 42%, rgba(7,17,35,0.35) 70%, rgba(7,17,35,0.2) 100%)',
            }}
            aria-hidden="true"
          />
          <div className="absolute end-0 top-0 z-10 rounded-es-2xl bg-[color:var(--navy-deep)] px-5 py-3 text-sm font-bold text-white shadow-lg">
            {t('platform.hero.badge')}
          </div>

          <div className="section-shell relative z-10 flex min-h-[min(92svh,42rem)] flex-col justify-end py-16 sm:py-20">
            <nav className="text-sm text-white/70" aria-label="Breadcrumb">
              <a href="/" className="transition hover:text-white">
                {t('footer.nav.home')}
              </a>
              <span className="mx-2 opacity-50">/</span>
              <a href="/#services" className="transition hover:text-white">
                {t('nav.services')}
              </a>
              <span className="mx-2 opacity-50">/</span>
              <span className="text-white">{t('platform.breadcrumb')}</span>
            </nav>

            <Reveal className="mt-8 max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-white/80 uppercase">
                {t('platform.hero.eyebrow')}
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem]">
                {t('platform.hero.title')}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {t('platform.hero.lead')}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {HERO_TAGS.map((key) => (
                  <li
                    key={key}
                    className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
                  >
                    {t(`platform.hero.tag.${key}`)}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#models" className="btn-cta group">
                  {t('platform.hero.ctaPrimary')}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </a>
                <button
                  type="button"
                  onClick={consult.open}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/35 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/18"
                >
                  {t('platform.hero.ctaSecondary')}
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.why.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.why.title')}</h2>
              <p className="hp-sub">{t('platform.why.lead')}</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_KEYS.map((key, i) => (
                <Reveal key={key} delay={i * 60}>
                  <div className="h-full rounded-2xl border border-[color:var(--brand)]/10 bg-[color:color-mix(in_oklab,var(--brand-sky)_8%,white)] p-5">
                    <h3 className="text-lg font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.why.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-brand-muted)]">
                      {t(`platform.why.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="models" className="section-y bg-[color:color-mix(in_oklab,var(--brand-sky)_10%,white)]">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.models.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.models.title')}</h2>
              <p className="hp-sub">{t('platform.models.lead')}</p>
              <p className="mt-3 text-xs text-[color:var(--color-brand-muted)]">{t('platform.models.note')}</p>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MODEL_KEYS.map((key, i) => (
                <Reveal key={key} delay={i * 40}>
                  <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[color:var(--brand)]/10 bg-white shadow-[0_16px_36px_-28px_rgba(8,25,56,0.5)]">
                    <span className="absolute end-3 top-3 z-10 rounded-full bg-[color:var(--navy-deep)] px-2.5 py-1 text-[0.65rem] font-bold tracking-wide text-white">
                      {t(`platform.models.${key}.size`)}
                    </span>
                    <div className="relative bg-[linear-gradient(180deg,#f4f8ff_0%,#ffffff_72%)] px-5 pb-1 pt-6">
                      <OptimizedImage
                        src={MODEL_IMAGES[key]}
                        alt={t(`platform.models.${key}.alt`)}
                        kind="card"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        width={720}
                        height={480}
                        className="mx-auto h-36 w-auto object-contain sm:h-40"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 pt-3">
                      <p className="text-[0.68rem] font-bold tracking-[0.14em] text-[color:var(--cta)] uppercase">
                        {t(`platform.models.${key}.tier`)}
                      </p>
                      <h3 className="mt-1.5 text-xl font-bold text-[color:var(--color-brand-primary)]">
                        {t(`platform.models.${key}.name`)}
                        <span className="ms-1.5 text-base font-semibold text-[color:var(--color-brand-muted)]">
                          ({t(`platform.models.${key}.size`)})
                        </span>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-brand-muted)]">
                        {t(`platform.models.${key}.desc`)}
                      </p>
                      <dl className="mt-4 grid gap-2 text-xs">
                        <div className="flex gap-2">
                          <dt className="shrink-0 font-semibold text-[color:var(--navy-deep)]">
                            {t('platform.models.label.size')}:
                          </dt>
                          <dd className="text-[color:var(--color-brand-muted)]">
                            {t(`platform.models.${key}.size`)}
                          </dd>
                        </div>
                        {t(`platform.models.${key}.users`) ? (
                          <div className="flex gap-2">
                            <dt className="shrink-0 font-semibold text-[color:var(--navy-deep)]">
                              {t('platform.models.label.users')}:
                            </dt>
                            <dd className="text-[color:var(--color-brand-muted)]">
                              {t(`platform.models.${key}.users`)}
                            </dd>
                          </div>
                        ) : null}
                        <div className="flex gap-2">
                          <dt className="shrink-0 font-semibold text-[color:var(--navy-deep)]">
                            {t('platform.models.label.fit')}:
                          </dt>
                          <dd className="text-[color:var(--color-brand-muted)]">
                            {t(`platform.models.${key}.fit`)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm font-medium text-[color:var(--navy-deep)]">
              {t('platform.models.footer')}
            </p>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.routing.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.routing.title')}</h2>
              <p className="hp-sub">{t('platform.routing.lead')}</p>
            </Reveal>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ROUTE_KEYS.map((key, i) => (
                <Reveal as="li" key={key} delay={i * 50}>
                  <div className="h-full rounded-2xl border border-[color:var(--brand)]/10 p-5">
                    <span className="text-xs font-bold tracking-[0.14em] text-[color:var(--cta)]">
                      0{key}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.routing.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--color-brand-muted)]">
                      {t(`platform.routing.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-10 rounded-2xl border border-[color:var(--brand)]/10 bg-[color:color-mix(in_oklab,var(--brand-sky)_8%,white)] p-6">
              <h3 className="text-lg font-bold text-[color:var(--color-brand-primary)]">
                {t('platform.routing.examples')}
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {EXAMPLE_KEYS.map((key) => (
                  <li
                    key={key}
                    className="rounded-xl bg-white px-4 py-3 text-sm shadow-sm"
                  >
                    <p className="font-medium text-[color:var(--color-brand-primary)]">
                      {t(`platform.routing.ex.${key}.task`)}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[color:var(--cta)]">
                      {t(`platform.routing.ex.${key}.model`)}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="section-y bg-[color:color-mix(in_oklab,var(--brand-sky)_10%,white)]">
          <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl">
                <OptimizedImage
                  src={JOHANA_IMAGE}
                  alt={t('platform.johana.alt')}
                  kind="card"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  width={1200}
                  height={800}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute start-0 top-0 rounded-ee-2xl bg-[color:var(--navy-deep)] px-4 py-2 text-xs font-bold text-white">
                  {t('platform.hero.badge')}
                </span>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <p className="hp-eyebrow">{t('platform.johana.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.johana.title')}</h2>
              <p className="hp-sub">{t('platform.johana.lead')}</p>
              <ul className="mt-6 grid gap-3">
                {JOHANA_POINTS.map((key) => (
                  <li
                    key={key}
                    className="flex items-start gap-2.5 text-sm text-[color:var(--color-brand-primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--cta)]" />
                    {t(`platform.johana.${key}`)}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={consult.open} className="btn-cta mt-8">
                {t('platform.johana.cta')}
              </button>
            </Reveal>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.agents.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.agents.title')}</h2>
              <p className="hp-sub">{t('platform.agents.lead')}</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AGENT_KEYS.map((key, i) => (
                <Reveal key={key} delay={i * 40}>
                  <div className="h-full rounded-2xl border border-[color:var(--brand)]/10 p-5">
                    <h3 className="font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.agents.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--color-brand-muted)]">
                      {t(`platform.agents.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm font-medium text-[color:var(--navy-deep)]">
              {t('platform.agents.footer')}
            </p>
          </div>
        </section>

        <section className="section-y bg-[color:color-mix(in_oklab,var(--brand-sky)_10%,white)]">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.dash.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.dash.title')}</h2>
              <p className="hp-sub">{t('platform.dash.lead')}</p>
            </Reveal>
            <p className="mt-8 text-xs font-bold tracking-[0.14em] text-[color:var(--cta)] uppercase">
              {t('platform.dash.label')}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DASH_KEYS.map((key, i) => (
                <Reveal key={key} delay={i * 40}>
                  <div className="rounded-2xl border border-[color:var(--brand)]/10 bg-white p-5">
                    <h3 className="font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.dash.${key}.title`)}
                    </h3>
                    <p className="mt-1 text-sm text-[color:var(--color-brand-muted)]">
                      {t(`platform.dash.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 rounded-2xl bg-[color:var(--navy-deep)] p-6 text-white">
              <p className="text-xs font-bold tracking-[0.14em] text-white/70 uppercase">
                {t('platform.dash.ask')}
              </p>
              <p className="mt-3 text-lg font-semibold">{t('platform.dash.question')}</p>
              <p className="mt-3 text-sm text-white/80">{t('platform.dash.answer')}</p>
            </Reveal>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.deploy.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.deploy.title')}</h2>
              <p className="hp-sub">{t('platform.deploy.lead')}</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DEPLOY_KEYS.map((key, i) => (
                <Reveal key={key} delay={i * 50}>
                  <div className="h-full rounded-2xl border border-[color:var(--brand)]/10 bg-[color:color-mix(in_oklab,var(--brand-sky)_8%,white)] p-5">
                    <h3 className="font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.deploy.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--color-brand-muted)]">
                      {t(`platform.deploy.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-sm text-[color:var(--color-brand-muted)]">{t('platform.deploy.note')}</p>
          </div>
        </section>

        <section className="section-y bg-[color:color-mix(in_oklab,var(--brand-sky)_10%,white)]">
          <div className="section-shell grid gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="hp-eyebrow">{t('platform.control.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.control.title')}</h2>
              <p className="hp-sub">{t('platform.control.lead')}</p>
              <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {CONTROL_FLOW.map((key) => (
                  <li
                    key={key}
                    className="rounded-xl bg-white px-3 py-4 text-center shadow-sm"
                  >
                    <span className="text-[0.65rem] font-bold tracking-[0.14em] text-[color:var(--cta)]">
                      0{key}
                    </span>
                    <p className="mt-1 text-sm font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.control.${key}`)}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={80}>
              <div className="rounded-2xl border border-[color:var(--brand)]/10 bg-white p-6">
                <h3 className="text-lg font-bold text-[color:var(--color-brand-primary)]">
                  {t('platform.control.listTitle')}
                </h3>
                <ul className="mt-4 grid gap-2.5">
                  {CONTROL_LIST.map((key) => (
                    <li
                      key={key}
                      className="flex items-center gap-2 text-sm text-[color:var(--color-brand-primary)]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[color:var(--cta)]" />
                      {t(`platform.control.list.${key}`)}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-[color:var(--color-brand-muted)]">
                  {t('platform.control.note')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.industries.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.industries.title')}</h2>
              <p className="hp-sub">{t('platform.industries.lead')}</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRY_KEYS.map((key, i) => (
                <Reveal key={key} delay={i * 40}>
                  <div className="rounded-2xl border border-[color:var(--brand)]/10 p-5">
                    <h3 className="font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.industries.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--color-brand-muted)]">
                      {t(`platform.industries.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-[color:color-mix(in_oklab,var(--brand-sky)_10%,white)]">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t('platform.path.eyebrow')}</p>
              <h2 className="hp-title">{t('platform.path.title')}</h2>
              <p className="hp-sub">{t('platform.path.lead')}</p>
            </Reveal>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PATH_KEYS.map((key, i) => (
                <Reveal as="li" key={key} delay={i * 40}>
                  <div className="h-full rounded-2xl border border-[color:var(--brand)]/10 bg-white p-5">
                    <span className="text-xs font-bold tracking-[0.14em] text-[color:var(--cta)]">
                      0{key}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[color:var(--color-brand-primary)]">
                      {t(`platform.path.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-sm text-[color:var(--color-brand-muted)]">
                      {t(`platform.path.${key}.body`)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-y bg-[color:var(--navy-deep)] text-white">
          <div className="section-shell">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('platform.cta.title')}</h2>
              <p className="mt-4 text-base text-white/80">{t('platform.cta.lead')}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={consult.open} className="btn-cta">
                  {t('platform.cta.primary')}
                </button>
                <a
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {t('platform.cta.secondary')}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {consult.modal}
      </main>
    </>
  )
}
