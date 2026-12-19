import { useEffect, useState } from 'react'

// Per-concept media for the lesson player: a teaching diagram, a case photo,
// or both. Keyed `${module name}::${concept title}`. A concept with no entry
// shows its text only; nothing decorative is added.
//
// Each entry:
//   Diagram   component taking { step, focus }
//   steps     one value per beat (screen) of the concept: how far the diagram
//             is built on that screen, or null to hide it there
//   focus     optional, per beat: indexes to emphasize (the rest dim)
//   finalStep the fully built state, used by the one-page view
//   caption   optional line under the diagram
// Every label is taken from the concept's own verified text. Bars are used
// only where the text gives real quantities.

function useNarrow() {
  const q = '(max-width: 640px)'
  const [n, setN] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q), fn = e => setN(e.matches)
    m.addEventListener('change', fn); return () => m.removeEventListener('change', fn)
  }, [])
  return n
}

// Mounts at step 0 and moves to the requested step on the next frame, so a
// diagram animates in the first time it appears as well as between screens.
export function DiagramHost({ media, step, focus }) {
  const [s, setS] = useState(0)
  useEffect(() => { const id = requestAnimationFrame(() => setS(step)); return () => cancelAnimationFrame(id) }, [step])
  const D = media.Diagram
  return (
    <div className="lp-diawrap">
      <D step={s} focus={focus} />
      {media.caption && <p className="lp-diacap">{media.caption}</p>}
    </div>
  )
}

// ── generic diagrams ────────────────────────────────────────────────────────
// Ordered sequence: numbered items revealed left to right. Pass plain = true
// for a parallel set with no inherent order (items are not numbered).
const seq = (items, axis, plain) => function Sequence({ step, focus }) {
  return (
    <div className="lp-seq" style={{ '--n': items.length }} role="img" aria-label={items.map((it, i) => `${i + 1}. ${it[0]}`).join('. ')}>
      {items.map(([t, s], i) => (
        <div key={i} className={'lp-seq-i' + (i < step ? ' on' : '') + (focus && !focus.includes(i) ? ' dim' : '')} style={{ transitionDelay: `${i * 90}ms` }}>
          {!plain && <b>{String(i + 1).padStart(2, '0')}</b>}<span className="t">{t}</span>{s && <span className="s">{s}</span>}
        </div>
      ))}
      {axis && <div className={'lp-axis' + (step >= items.length ? ' on' : '')}><span>{axis[0]}</span><i /><span>{axis[1]}</span></div>}
    </div>
  )
}

// Side-by-side comparison: step n shows n columns, one more shows the rule.
const cmp = (cols, rule) => function Compare({ step }) {
  return (
    <div className="lp-cmp" style={{ '--n': cols.length }} role="img" aria-label={cols.map(c => `${c[0]}: ${c[1].join('; ')}`).join('. ')}>
      {cols.map(([title, points, tag], i) => (
        <div key={i} className={'lp-cmp-c' + (i < step ? ' on' : '')} style={{ transitionDelay: `${i * 120}ms` }}>
          {tag && <span className="tag">{tag}</span>}
          <h4>{title}</h4>
          <ul>{points.map((p, k) => <li key={k}>{p}</li>)}</ul>
        </div>
      ))}
      {rule && <p className={'lp-rule' + (step > cols.length ? ' on' : '')}>{rule}</p>}
    </div>
  )
}

// Proportional bars, for quantities the text states.
const bars = (rows, rule) => function Bars({ step, focus }) {
  const max = Math.max(...rows.map(r => r[2]))
  return (
    <div className="lp-bars" role="img" aria-label={rows.map(r => `${r[0]}: ${r[3]}`).join('. ')}>
      {rows.map(([t, s, v, label], i) => (
        <div key={i} className={'lp-bar' + (i < step ? ' on' : '') + (focus && !focus.includes(i) ? ' dim' : '')} style={{ transitionDelay: `${i * 110}ms` }}>
          <div className="lab"><b>{t}</b>{s && <span>{s}</span>}</div>
          <div className="trk"><i style={{ width: i < step ? `${(v / max) * 100}%` : 0, transitionDelay: `${i * 110}ms` }} /><em>{label}</em></div>
        </div>
      ))}
      {rule && <p className={'lp-rule' + (step > rows.length ? ' on' : '')}>{rule}</p>}
    </div>
  )
}

const base = import.meta.env.BASE_URL
void base, seq, cmp, bars

// Module-name constants go here, one per module that has media:
//   const LAW = 'Special Education Law & Policy'

const NUM = 'Number Sense & Operations'
const RPR = 'Ratios & Proportional Relationships'
const DSP = 'Data, Statistics & Probability'
const TM = 'Teaching Mathematics'

export const LESSON_MEDIA = {
  [`${NUM}::Order of Operations`]: {
    Diagram: seq([
      ['Grouping symbols'],
      ['Exponents'],
      ['Multiplication and division', 'Together, from left to right'],
      ['Addition and subtraction', 'Together, from left to right'],
    ]),
    steps: [4, 4], focus: [null, [2, 3]], finalStep: 4,
  },
  [`${NUM}::Factors, Multiples, and Primes`]: {
    Diagram: cmp([
      ['GCF', ['Largest equal groups with nothing left over', 'Lowest power of each shared prime']],
      ['LCM', ['When two repeating cycles align again', 'Highest power of every prime that appears']],
    ]),
    steps: [2, 2, null], finalStep: 2,
  },
  [`${RPR}::Proportional Relationships`]: {
    Diagram: cmp([
      ['Proportional', ['y = kx', 'y/x is the same constant for every pair', 'Straight line through the origin']],
      ['Linear, not proportional', ['y = kx + b', 'b is not 0']],
    ]),
    steps: [1, 2, null], finalStep: 2,
  },
  [`${DSP}::Center, Outliers, and Simple Probability`]: {
    Diagram: cmp([
      ['Mean', ['Sum divided by count', 'Sensitive to outliers']],
      ['Median', ['Middle of the ordered data', 'Resistant to outliers']],
    ], 'A single low outlier drags the mean below the median.'),
    steps: [3, null, null], finalStep: 3,
  },
  [`${TM}::The CRA Instructional Sequence`]: {
    Diagram: seq([
      ['Concrete', 'Manipulating physical objects'],
      ['Representational', 'Drawings and diagrams that mirror the objects'],
      ['Abstract', 'Symbols alone'],
    ]),
    steps: [3, 3, null], focus: [[1], null, null], finalStep: 3,
  },
  [`${TM}::Discourse, Practices, and Developmental Progressions`]: {
    Diagram: seq([
      ['Counting all'],
      ['Counting on', 'From the larger addend'],
      ['Derived facts'],
      ['Fluency'],
    ]),
    steps: [null, 4, null], finalStep: 4,
    caption: 'The documented progression in early addition.',
  },
}

export const mediaFor = (domain, title) => LESSON_MEDIA[`${domain}::${title}`] || null
