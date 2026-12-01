import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { Reveal } from '../Reveal'
import { useConsultation } from './useConsultation'

/** Final homepage CTA — centered Private AI consultation banner. */
export function HomeFinalCta() {
  const { t } = useLanguage()
  const consult = useConsultation()

  return (
    <section className="bg-white px-4 pb-16 pt-4 sm:px-6 lg:px-8 lg:pb-24">
      <Reveal className="hp-final mx-auto max-w-[80rem]">
        <div className="hp-final-inner">
          <p className="hp-final-eyebrow">{t('hp.final.eyebrow')}</p>
          <h2 className="hp-final-title">{t('hp.final.title')}</h2>
          <p className="hp-final-body">{t('hp.final.body')}</p>
          <p className="hp-final-closing">{t('hp.final.closing')}</p>
          <div className="hp-final-actions">
            <button type="button" onClick={consult.open} className="hp-final-btn-primary group">
              {t('hp.final.cta')}
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <a href="/private-ai-platform" className="hp-final-btn-secondary">
              {t('hp.final.secondary')}
            </a>
          </div>
        </div>
      </Reveal>
      {consult.modal}
    </section>
  )
}
