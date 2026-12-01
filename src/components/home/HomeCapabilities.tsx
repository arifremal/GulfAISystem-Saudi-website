import { ArrowRight, BookOpen, Sparkles, Users } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { Reveal } from '../Reveal'

const FEATURES = [
  { key: 'knowledge', icon: BookOpen, href: '/private-ai-platform' },
  { key: 'people', icon: Users, href: '/#platform' },
  { key: 'future', icon: Sparkles, href: '/#approach' },
] as const

const VIDEO_SRC = '/assets/home-section/private-ai-wave.mp4'
const VIDEO_POSTER = '/assets/home-section/private-ai-wave-poster.webp'

/** Business potential intro (Private AI) — first major section after Hero. */
export function HomeCapabilities() {
  const { t } = useLanguage()

  return (
    <section className="hp-section hp-bg-soft">
      <div className="section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <p className="hp-eyebrow">{t('hp.cap.eyebrow')}</p>
            <h2 className="hp-title">{t('hp.cap.title')}</h2>
            <p className="hp-sub">{t('hp.cap.subtitle')}</p>

            <ul className="mt-8 grid gap-4" aria-label={t('hp.cap.aria')}>
              {FEATURES.map(({ key, icon: Icon, href }) => (
                <li key={key}>
                  <a href={href} className="hp-cap-link group">
                    <span className="hp-cap-link-icon">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.975rem] font-semibold text-[color:var(--hp-ink)]">
                        {t(`hp.cap.${key}.title`)}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-brand-muted">
                        {t(`hp.cap.${key}.body`)}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <a href="/private-ai-platform" className="btn-cta group mt-8 w-fit">
              {t('hp.cap.primary.cta')}
              <ArrowRight
                className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="hp-cap-video">
              <video
                className="hp-cap-video-el"
                src={VIDEO_SRC}
                poster={VIDEO_POSTER}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={t('hp.cap.videoAlt')}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
