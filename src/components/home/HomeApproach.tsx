import { approachSteps } from '../../data/content'
import { useLanguage } from '../../i18n'
import { Reveal } from '../Reveal'

/** Implementation journey — Discover → Design → Deploy → Expand style timeline. */
export function HomeApproach() {
  const { t } = useLanguage()

  return (
    <section id="approach" className="hp-section hp-anchor bg-white">
      <div className="section-shell">
        <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="hp-eyebrow">{t('hp.approach.eyebrow')}</p>
            <h2 className="hp-title">{t('approach.title')}</h2>
          </div>
          <p className="text-[1.0625rem] leading-relaxed text-brand-muted lg:col-span-5">
            {t('approach.subtitle')}
          </p>
        </Reveal>

        <ol className="hp-journey">
          {approachSteps.map((step, index) => (
            <Reveal as="li" key={step.key} delay={index * 80} className="hp-journey-step">
              <span className="hp-journey-index" aria-hidden="true">
                {`0${index + 1}`}
              </span>
              <span className="hp-journey-rail" aria-hidden="true" />
              <div className="hp-journey-card">
                <p className="hp-kicker text-[color:var(--cta)]">{t(`approach.${step.key}.timing`)}</p>
                <h3 className="mt-2 text-[1.0625rem] font-semibold text-[color:var(--hp-ink)]">
                  {t(`approach.${step.key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {t(`approach.${step.key}.description`)}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <p className="hp-closing">{t('hp.approach.closing')}</p>
        </Reveal>
      </div>
    </section>
  )
}
