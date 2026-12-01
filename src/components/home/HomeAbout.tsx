import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { OptimizedImage } from '../OptimizedImage'
import { Reveal } from '../Reveal'

/** About: editorial statement beside a stacked team photograph composition. */
export function HomeAbout() {
  const { t } = useLanguage()

  return (
    <section id="about-intro" className="hp-section hp-about bg-white">
      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="hp-eyebrow">{t('aboutIntro.eyebrow')}</p>
            <h2 className="hp-title">{t('aboutIntro.title')}</h2>
            <p className="hp-sub">{t('aboutIntro.body')}</p>
            <p className="hp-sub hp-about-body2">{t('aboutIntro.body2')}</p>
            <p className="hp-closing hp-about-body2">{t('aboutIntro.closing')}</p>

            <a href="/about" className="btn-cta group mt-8 w-fit">
              {t('aboutIntro.cta')}
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="hp-about-visual">
              <span className="hp-about-blob" aria-hidden="true" />

              <div className="hp-about-main">
                <OptimizedImage
                  src="/assets/about-hero-team.webp"
                  alt={t('aboutIntro.imageAlt')}
                  kind="card"
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  width={1200}
                  height={800}
                  className="hp-about-main-img"
                />
                <span className="hp-about-badge">{t('aboutIntro.badge')}</span>
              </div>

              <div className="hp-about-inset">
                <OptimizedImage
                  src="/assets/about/collab-event-11.png"
                  alt={t('aboutIntro.insetAlt')}
                  kind="card"
                  sizes="(min-width: 1024px) 22vw, 55vw"
                  width={800}
                  height={600}
                  className="hp-about-inset-img"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
