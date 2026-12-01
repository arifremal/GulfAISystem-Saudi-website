import { Code2, Lock, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react'
import { proofStatKeys } from '../data/content'
import { useLanguage } from '../i18n'
import { Reveal } from './Reveal'

const proofIcons: Record<(typeof proofStatKeys)[number], LucideIcon> = {
  '1': Lock,
  '2': Sparkles,
  '3': Code2,
  '4': ShieldCheck,
}

export function ProofStrip() {
  const { t } = useLanguage()

  return (
    <section className="hp-proof" aria-label={t('proof.aria')}>
      <div className="section-shell">
        <Reveal className="hp-proof-panel">
          <div className="hp-proof-grid bg-grid" aria-hidden="true" />
          <svg className="hp-proof-wave" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="hp-proof-wave-path"
              d="M0 140 C180 70 320 190 500 120 C680 50 820 180 1000 110 C1100 75 1160 95 1200 90"
              fill="none"
              stroke="rgba(125, 211, 252, 0.45)"
              strokeWidth="1.5"
              strokeDasharray="2.5 6"
              strokeLinecap="round"
            />
            <path
              className="hp-proof-wave-path hp-proof-wave-path--lag"
              d="M0 165 C200 95 360 205 540 140 C720 75 860 195 1040 130 C1120 100 1170 120 1200 125"
              fill="none"
              stroke="rgba(96, 165, 250, 0.28)"
              strokeWidth="1.25"
              strokeDasharray="1.5 7"
              strokeLinecap="round"
            />
          </svg>

          <ul className="hp-proof-list">
            {proofStatKeys.map((key, index) => {
              const Icon = proofIcons[key]
              return (
                <li key={key} className="hp-proof-item">
                  <Reveal delay={index * 70} className="hp-proof-item-inner">
                    <span className="hp-proof-icon" aria-hidden="true">
                      <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.75} />
                    </span>
                    <p className="hp-proof-value">{t(`proof.${key}.value`)}</p>
                    <p className="hp-proof-label">{t(`proof.${key}.label`)}</p>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
