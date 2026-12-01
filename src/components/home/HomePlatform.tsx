import { useId, useState } from 'react'
import { BookOpen, Bot, BrainCircuit, LayoutDashboard } from 'lucide-react'
import { useLanguage } from '../../i18n'
import { Reveal } from '../Reveal'

const STAGES = [
  { key: '1', icon: BookOpen, node: 'knowledge' },
  { key: '2', icon: BrainCircuit, node: 'llm' },
  { key: '3', icon: Bot, node: 'agents' },
  { key: '4', icon: LayoutDashboard, node: 'outputs' },
] as const

type StageNode = (typeof STAGES)[number]['node']

function ArchitectureDiagram({
  active,
  labels,
  perimeter,
  approval,
}: {
  active: StageNode
  labels: Record<StageNode, string>
  perimeter: string
  approval: string
}) {
  const is = (node: StageNode) => active === node

  return (
    <div className="hp-arch" aria-hidden="true">
      <svg className="hp-arch-svg" viewBox="0 0 560 420" role="img">
        <defs>
          <linearGradient id="hpArchBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4f8ff" />
            <stop offset="55%" stopColor="#eaf1fb" />
            <stop offset="100%" stopColor="#f7f9fc" />
          </linearGradient>
          <linearGradient id="hpArchCore" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1447e6" />
            <stop offset="100%" stopColor="#0b2ea8" />
          </linearGradient>
          <marker id="hpArchArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
          </marker>
          <marker id="hpArchArrowOn" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#1447e6" />
          </marker>
        </defs>

        <rect x="0" y="0" width="560" height="420" rx="28" fill="url(#hpArchBg)" />
        <rect
          x="18"
          y="18"
          width="524"
          height="384"
          rx="22"
          fill="none"
          stroke="rgba(20,71,230,0.08)"
          strokeWidth="1"
        />

        <text x="40" y="48" className="hp-arch-perimeter">
          {perimeter}
        </text>

        {/* Connection paths */}
        <path
          className={`hp-arch-link${is('knowledge') || is('llm') ? ' is-on' : ''}`}
          d="M168 140 C220 140, 240 180, 280 210"
          fill="none"
          strokeWidth="1.75"
          markerEnd={is('knowledge') || is('llm') ? 'url(#hpArchArrowOn)' : 'url(#hpArchArrow)'}
        />
        <path
          className={`hp-arch-link${is('llm') || is('agents') ? ' is-on' : ''}`}
          d="M280 260 C280 300, 250 320, 200 335"
          fill="none"
          strokeWidth="1.75"
          markerEnd={is('llm') || is('agents') ? 'url(#hpArchArrowOn)' : 'url(#hpArchArrow)'}
        />
        <path
          className={`hp-arch-link${is('agents') || is('outputs') ? ' is-on' : ''}`}
          d="M360 335 C410 320, 430 290, 430 250"
          fill="none"
          strokeWidth="1.75"
          markerEnd={is('agents') || is('outputs') ? 'url(#hpArchArrowOn)' : 'url(#hpArchArrow)'}
        />
        <path
          className={`hp-arch-link hp-arch-link--soft${is('outputs') || is('llm') ? ' is-on' : ''}`}
          d="M390 180 C360 200, 330 220, 310 235"
          fill="none"
          strokeWidth="1.25"
          strokeDasharray="4 5"
        />

        {/* Knowledge node */}
        <g className={`hp-arch-node${is('knowledge') ? ' is-on' : ''}`}>
          <rect x="48" y="88" width="120" height="108" rx="16" className="hp-arch-node-bg" />
          <rect x="66" y="108" width="28" height="36" rx="4" className="hp-arch-glyph" />
          <rect x="102" y="108" width="28" height="36" rx="4" className="hp-arch-glyph" />
          <rect x="66" y="152" width="64" height="10" rx="3" className="hp-arch-glyph-soft" />
          <rect x="66" y="166" width="48" height="8" rx="3" className="hp-arch-glyph-soft" />
          <text x="108" y="214" textAnchor="middle" className="hp-arch-label">
            {labels.knowledge}
          </text>
        </g>

        {/* Outputs node */}
        <g className={`hp-arch-node${is('outputs') ? ' is-on' : ''}`}>
          <rect x="372" y="88" width="140" height="108" rx="16" className="hp-arch-node-bg" />
          <rect x="392" y="112" width="42" height="28" rx="4" className="hp-arch-glyph" />
          <rect x="444" y="112" width="42" height="28" rx="4" className="hp-arch-glyph" />
          <rect x="392" y="148" width="94" height="8" rx="3" className="hp-arch-glyph-soft" />
          <rect x="392" y="162" width="70" height="8" rx="3" className="hp-arch-glyph-soft" />
          <text x="442" y="214" textAnchor="middle" className="hp-arch-label">
            {labels.outputs}
          </text>
        </g>

        {/* Private LLM core */}
        <g className={`hp-arch-core${is('llm') ? ' is-on' : ''}`}>
          <circle cx="280" cy="230" r="58" className="hp-arch-core-ring" />
          <circle cx="280" cy="230" r="46" className="hp-arch-core-fill" />
          <path
            d="M255 230 C262 214, 270 214, 280 230 C290 246, 298 246, 305 230"
            fill="none"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M262 242 C270 252, 290 252, 298 242"
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text x="280" y="308" textAnchor="middle" className="hp-arch-label hp-arch-label--core">
            {labels.llm}
          </text>
        </g>

        {/* Agents node */}
        <g className={`hp-arch-node${is('agents') ? ' is-on' : ''}`}>
          <rect x="148" y="318" width="120" height="64" rx="14" className="hp-arch-node-bg" />
          <circle cx="178" cy="348" r="10" className="hp-arch-glyph" />
          <circle cx="208" cy="348" r="10" className="hp-arch-glyph" />
          <circle cx="238" cy="348" r="10" className="hp-arch-glyph" />
          <text x="208" y="404" textAnchor="middle" className="hp-arch-label">
            {labels.agents}
          </text>
        </g>

        <g className={`hp-arch-chip${is('agents') ? ' is-on' : ''}`}>
          <rect x="286" y="336" width="108" height="28" rx="14" className="hp-arch-chip-bg" />
          <text x="340" y="354" textAnchor="middle" className="hp-arch-chip-text">
            {approval}
          </text>
        </g>
      </svg>
    </div>
  )
}

/** Private AI Architecture Showcase — interactive process visualisation. */
export function HomePlatform() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const baseId = useId()
  const stage = STAGES[active]
  const StageIcon = stage.icon

  const labels = {
    knowledge: t('hp.platform.viz.knowledge'),
    llm: t('hp.platform.viz.llm'),
    agents: t('hp.platform.viz.agents'),
    outputs: t('hp.platform.viz.outputs'),
  }

  return (
    <section id="platform" className="hp-section hp-anchor hp-bg-soft">
      <div className="section-shell">
        <Reveal>
          <div className="hp-arch-layout">
            <div className="hp-arch-left">
              <p className="hp-eyebrow">{t('hp.platform.eyebrow')}</p>
              <h2 className="hp-title">{t('hp.platform.title')}</h2>
              <p className="hp-sub">{t('hp.platform.subtitle')}</p>

              <div
                className="hp-arch-steps"
                role="tablist"
                aria-label={t('hp.platform.aria')}
                aria-orientation="vertical"
              >
                {STAGES.map((item, index) => {
                  const selected = index === active
                  const Icon = item.icon
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      id={`${baseId}-tab-${item.key}`}
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel`}
                      className={`hp-arch-step${selected ? ' is-on' : ''}${index < active ? ' is-done' : ''}`}
                      onClick={() => setActive(index)}
                    >
                      <span className="hp-arch-step-marker" aria-hidden="true">
                        <span className="hp-arch-step-n">{`0${item.key}`}</span>
                        {index < STAGES.length - 1 ? <span className="hp-arch-step-line" /> : null}
                      </span>
                      <span className="hp-arch-step-body">
                        <span className="hp-arch-step-head">
                          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          <span className="hp-arch-step-title">{t(`hp.platform.${item.key}.title`)}</span>
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div
                role="tabpanel"
                id={`${baseId}-panel`}
                aria-labelledby={`${baseId}-tab-${stage.key}`}
                className="hp-arch-detail"
                key={stage.key}
              >
                <p className="hp-arch-detail-body">{t(`hp.platform.${stage.key}.body`)}</p>
                {stage.key === '3' ? (
                  <p className="hp-arch-detail-note">{t('hp.platform.oversight.body')}</p>
                ) : null}
              </div>
            </div>

            <div className="hp-arch-right">
              <Reveal delay={80} className="hp-arch-frame">
                <div className="hp-arch-frame-top">
                  <span className="hp-arch-frame-badge">
                    <StageIcon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    {t('hp.platform.stepLabel', { n: stage.key })}
                  </span>
                  <p className="hp-arch-frame-title">{t(`hp.platform.${stage.key}.title`)}</p>
                </div>
                <ArchitectureDiagram
                  active={stage.node}
                  labels={labels}
                  perimeter={t('hp.platform.viz.perimeter')}
                  approval={t('hp.platform.viz.approval')}
                />
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
