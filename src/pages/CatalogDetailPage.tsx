import { ArrowUpRight } from 'lucide-react'
import { useConsultation } from '../components/home/useConsultation'
import { PageSeo } from '../components/PageSeo'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../i18n'

type CatalogDetailPageProps = {
  kind: 'solutions' | 'agents'
  id: string
  hubPath: string
  path: string
}

export function CatalogDetailPage({ kind, id, hubPath, path }: CatalogDetailPageProps) {
  const { t } = useLanguage()
  const consult = useConsultation()
  const prefix = kind === 'solutions' ? 'solutionsHub' : 'agentsHub'

  return (
    <>
      <PageSeo
        title={t(`${prefix}.item.${id}.meta.title`)}
        description={t(`${prefix}.item.${id}.meta.description`)}
        path={path}
      />
      <main>
        <section className="relative overflow-hidden bg-[linear-gradient(165deg,#eef4ff_0%,#ffffff_48%,#f7fbff_100%)]">
          <div className="section-shell relative py-16 sm:py-20 lg:py-24">
            <nav className="text-sm text-[color:var(--color-brand-muted)]" aria-label="Breadcrumb">
              <a href="/" className="transition hover:text-[color:var(--cta)]">
                {t('footer.nav.home')}
              </a>
              <span className="mx-2 opacity-50">/</span>
              <a href={hubPath} className="transition hover:text-[color:var(--cta)]">
                {t(`nav.${kind}`)}
              </a>
              <span className="mx-2 opacity-50">/</span>
              <span className="text-[color:var(--color-brand-primary)]">
                {t(`${prefix}.item.${id}.title`)}
              </span>
            </nav>

            <Reveal className="mt-8 max-w-3xl">
              <p className="hp-eyebrow">{t(`nav.${kind}`)}</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-[color:var(--color-brand-primary)] sm:text-5xl">
                {t(`${prefix}.item.${id}.title`)}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[color:var(--navy-deep)]/80 sm:text-lg">
                {t(`${prefix}.item.${id}.desc`)}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={consult.open} className="btn-cta group">
                  {t(`${prefix}.detail.ctaPrimary`)}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </button>
                <a href={hubPath} className="btn-ghost">
                  {t(`${prefix}.detail.ctaSecondary`)}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <Reveal>
              <h2 className="text-2xl font-bold text-[color:var(--color-brand-primary)] sm:text-3xl">
                {t(`${prefix}.item.${id}.detailTitle`)}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[color:var(--navy-deep)]/80">
                {t(`${prefix}.item.${id}.detailBody`)}
              </p>
              <ul className="mt-8 grid gap-3">
                {(['1', '2', '3'] as const).map((n) => (
                  <li
                    key={n}
                    className="relative rounded-xl border border-[color:var(--brand)]/10 bg-[color:color-mix(in_oklab,var(--brand-sky)_8%,white)] px-4 py-3 ps-10 text-sm font-medium text-[color:var(--color-brand-primary)]"
                  >
                    <span className="absolute start-4 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[color:var(--cta)]" />
                    {t(`${prefix}.item.${id}.point.${n}`)}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-2xl border border-[color:var(--brand)]/12 bg-[linear-gradient(160deg,#1447e6_0%,#0f38b8_100%)] p-7 text-white shadow-[0_24px_48px_-28px_rgba(20,71,230,0.65)]">
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-white/75">
                  {t(`${prefix}.detail.cardEyebrow`)}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{t(`${prefix}.detail.cardTitle`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {t(`${prefix}.detail.cardBody`)}
                </p>
                <button
                  type="button"
                  onClick={consult.open}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-[color:var(--cta)] transition hover:bg-[#f4f8ff]"
                >
                  {t(`${prefix}.detail.cardCta`)}
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {consult.modal}
      </main>
    </>
  )
}
