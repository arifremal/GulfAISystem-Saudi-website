import { ArrowUpRight } from 'lucide-react'
import { useConsultation } from '../components/home/useConsultation'
import { PageSeo } from '../components/PageSeo'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../i18n'

type CatalogItem = {
  id: string
  path: string
}

type CatalogHubPageProps = {
  kind: 'solutions' | 'agents'
  items: readonly CatalogItem[]
  hubPath: string
}

export function CatalogHubPage({ kind, items, hubPath }: CatalogHubPageProps) {
  const { t } = useLanguage()
  const consult = useConsultation()
  const prefix = kind === 'solutions' ? 'solutionsHub' : 'agentsHub'

  return (
    <>
      <PageSeo
        title={t(`${prefix}.meta.title`)}
        description={t(`${prefix}.meta.description`)}
        path={hubPath}
      />
      <main>
        <section className="relative overflow-hidden bg-[linear-gradient(165deg,#eef4ff_0%,#ffffff_48%,#f7fbff_100%)]">
          <div className="section-shell relative py-16 sm:py-20 lg:py-24">
            <nav className="text-sm text-[color:var(--color-brand-muted)]" aria-label="Breadcrumb">
              <a href="/" className="transition hover:text-[color:var(--cta)]">
                {t('footer.nav.home')}
              </a>
              <span className="mx-2 opacity-50">/</span>
              <span className="text-[color:var(--color-brand-primary)]">{t(`nav.${kind}`)}</span>
            </nav>

            <Reveal className="mt-8 max-w-3xl">
              <p className="hp-eyebrow">{t(`${prefix}.eyebrow`)}</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-[color:var(--color-brand-primary)] sm:text-5xl">
                {t(`${prefix}.title`)}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[color:var(--navy-deep)]/80 sm:text-lg">
                {t(`${prefix}.lead`)}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#catalogue" className="btn-cta group">
                  {t(`${prefix}.ctaPrimary`)}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </a>
                <button type="button" onClick={consult.open} className="btn-ghost">
                  {t(`${prefix}.ctaSecondary`)}
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="catalogue" className="section-y bg-white">
          <div className="section-shell">
            <Reveal className="max-w-3xl">
              <p className="hp-eyebrow">{t(`${prefix}.catalogue.eyebrow`)}</p>
              <h2 className="hp-title">{t(`${prefix}.catalogue.title`)}</h2>
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <Reveal key={item.id} delay={index * 50}>
                  <a
                    href={item.path}
                    className="group flex h-full flex-col rounded-2xl border border-[color:var(--brand)]/10 bg-[color:color-mix(in_oklab,var(--brand-sky)_8%,white)] p-6 transition hover:-translate-y-0.5 hover:border-[color:var(--brand)]/25 hover:shadow-[0_18px_40px_-28px_rgba(20,71,230,0.45)]"
                  >
                    <h3 className="text-lg font-bold text-[color:var(--color-brand-primary)]">
                      {t(`${prefix}.item.${item.id}.title`)}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[color:var(--color-brand-muted)]">
                      {t(`${prefix}.item.${item.id}.desc`)}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--cta)]">
                      {t(`${prefix}.item.${item.id}.cta`)}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y bg-[color:color-mix(in_oklab,var(--brand-sky)_12%,white)]">
          <div className="section-shell">
            <Reveal className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-[color:var(--color-brand-primary)] sm:text-4xl">
                {t(`${prefix}.bottom.title`)}
              </h2>
              <p className="mt-4 text-base text-[color:var(--navy-deep)]/80">
                {t(`${prefix}.bottom.lead`)}
              </p>
              <button type="button" onClick={consult.open} className="btn-cta mx-auto mt-8">
                {t(`${prefix}.bottom.cta`)}
              </button>
            </Reveal>
          </div>
        </section>

        {consult.modal}
      </main>
    </>
  )
}
