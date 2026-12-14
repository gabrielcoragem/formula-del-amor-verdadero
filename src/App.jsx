import { useEffect, useMemo, useState } from 'react'
import { MODULES, TECHNIQUES, DAILY_CHALLENGES } from './data/program.js'
import { BONUSES, QUIZ } from './data/bonuses.js'
import { SUBSCRIPTIONS_URL, SUPPORT_EMAIL, PLAN_NAME, PLAN_PRICE } from './config.js'
import { PLAN, PLAN_WEEKS, SOS, SCRIPTS, SIGNS, MESSAGES, ACHIEVEMENTS } from './data/plan.js'

const KEY = 'fav_state_v1'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
const today = () => new Date().toISOString().slice(0, 10)
const dayStr = (offset) => new Date(Date.now() - offset * 864e5).toISOString().slice(0, 10)

// Índice de lecciones
const LESSONS = {}
for (const m of MODULES) m.lessons.forEach((l, i) => (LESSONS[l.id] = { ...l, parent: m, idx: i, kind: 'Módulo' }))
for (const t of TECHNIQUES) t.lessons.forEach((l, i) => (LESSONS[l.id] = { ...l, parent: t, idx: i, kind: 'Técnica' }))
for (const b of BONUSES) (b.lessons || []).forEach((l, i) => (LESSONS[l.id] = { ...l, parent: b, idx: i, kind: 'Bono' }))
const PROGRAM_IDS = MODULES.flatMap((m) => m.lessons.map((l) => l.id))
const TECH_IDS = TECHNIQUES.flatMap((t) => t.lessons.map((l) => l.id))
const ALL_IDS = Object.keys(LESSONS)
const lessonText = (l) => l.blocks.map((b) => b.p || b.h || b.quote || b.tip || (b.list || []).join('. ')).join('. ')
const SEARCH = ALL_IDS.map((id) => [id, (LESSONS[id].title + ' ' + LESSONS[id].parent.title + ' ' + lessonText(LESSONS[id])).toLowerCase()])

const SITUATIONS = [
  ['soltera', 'Estoy soltera', 'Quiero atraer al hombre correcto'],
  ['pareja', 'Tengo pareja', 'Quiero reavivar la chispa'],
  ['recuperar', 'Quiero recuperarlo', 'Nos distanciamos o terminamos'],
]

/* ---------- Iconos ---------- */
const I = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  book: 'M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5zM4 19.5A1.5 1.5 0 0 0 5.5 21H20',
  gift: 'M3 8h18v4H3zM5 12h14v9H5zM12 8v13M12 8S10.5 3 8 3.5 7 8 12 8zm0 0s1.5-5 4-4.5S17 8 12 8z',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
  cal: 'M4 6h16v15H4zM4 10h16M9 3v4M15 3v4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  back: 'M15 5l-7 7 7 7',
  check: 'M5 12.5l4.5 4.5L19 7',
  lock: 'M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  arrow: 'M9 5l7 7-7 7',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  pen: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
  chat: 'M4 5h16v11H8l-4 4z',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
  star: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',
  sos: 'M12 9v4M12 17h.01M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  play: 'M7 4.5v15l12-7.5z',
  stop: 'M6 6h12v12H6z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  script: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01',
  flame: 'M12 21a6 6 0 0 0 6-6c0-4-3-6-3-9-2 1-4 3-4 6-1-1-1.5-2-1.5-3C7 10.5 6 12.5 6 15a6 6 0 0 0 6 6z',
}
const Icon = ({ d, size = 22, stroke = 1.8, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={I[d]} />
  </svg>
)

/* ---------- Estado derivado ---------- */
function getStreak(days = {}) {
  let n = 0
  let start = days[today()] ? 0 : 1
  for (let i = start; i < 400; i++) { if (days[dayStr(i)]) n++; else break }
  return n
}
function getCounts(s, done) {
  const planDone = (s.plan || {})[s.user.situation] || []
  const modDone = MODULES.filter((m) => m.lessons.every((l) => done.has(l.id)))
  return {
    lessons: PROGRAM_IDS.filter((id) => done.has(id)).length,
    modules: modDone.length,
    chem: modDone.filter((m) => m.id !== 'cerebro').length,
    tech: TECHNIQUES.filter((t) => t.lessons.every((l) => done.has(l.id))).length,
    journal: (s.journal || []).length,
    plan: planDone.length,
    streak: getStreak(s.days),
    all: PROGRAM_IDS.every((id) => done.has(id)) && TECH_IDS.every((id) => done.has(id)),
  }
}

/* ---------- App ---------- */
export default function App() {
  const [s, setS] = useState(load)
  const [tab, setTab] = useState('inicio')
  const [stack, setStack] = useState([])

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(s)) }, [s])
  useEffect(() => { window.scrollTo(0, 0) }, [tab, stack.length])
  useEffect(() => () => { window.speechSynthesis?.cancel() }, [stack.length])

  const done = new Set(s.done || [])
  const update = (patch) => setS((p) => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) }))
  const activity = () => update((p) => ({ days: { ...(p.days || {}), [today()]: true } }))
  const push = (v) => setStack((st) => [...st, v])
  const pop = () => setStack((st) => st.slice(0, -1))
  const toggleDone = (id) => {
    update((p) => {
      const n = new Set(p.done || [])
      n.has(id) ? n.delete(id) : n.add(id)
      return { done: [...n] }
    })
    if (!done.has(id)) activity()
  }
  const go = (t) => { setStack([]); setTab(t) }

  if (!s.user) return <Onboarding onDone={(user) => update({ user, done: [], journal: [] })} />

  const ctx = { s, done, update, push, pop, toggleDone, activity, go }
  const view = stack[stack.length - 1]

  return (
    <div className="app">
      <div className="screen" key={view ? 'v' + stack.length : tab}>
        {view ? <View view={view} ctx={ctx} /> : (
          <>
            {tab === 'inicio' && <Home ctx={ctx} />}
            {tab === 'programa' && <Program ctx={ctx} />}
            {tab === 'plan' && <Plan ctx={ctx} />}
            {tab === 'bonos' && <Bonuses ctx={ctx} />}
            {tab === 'herramientas' && <Tools ctx={ctx} />}
            {tab === 'perfil' && <Profile ctx={ctx} />}
          </>
        )}
      </div>
      <nav className="tabbar" aria-label="Navegación principal">
        {[
          ['inicio', 'home', 'Inicio'],
          ['programa', 'book', 'Programa'],
          ['plan', 'cal', 'Plan'],
          ['bonos', 'gift', 'Bonos'],
          ['herramientas', 'spark', 'Recursos'],
          ['perfil', 'user', 'Perfil'],
        ].map(([id, ic, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}>
            <Icon d={ic} size={21} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

function View({ view, ctx }) {
  switch (view.type) {
    case 'module': return <ModuleView mod={view.mod} ctx={ctx} />
    case 'lesson': return <LessonView id={view.id} ctx={ctx} />
    case 'signs': return <SignsView ctx={ctx} />
    case 'quiz': return <QuizView ctx={ctx} />
    case 'messages': return <MessagesView ctx={ctx} />
    case 'journal': return <JournalView ctx={ctx} prompt={view.prompt} />
    case 'sos': return <SosView ctx={ctx} />
    case 'scripts': return <ScriptsView ctx={ctx} />
    case 'favorites': return <FavoritesView ctx={ctx} />
    default: return null
  }
}

/* ---------- Onboarding ---------- */
function Onboarding({ onDone }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [situation, setSituation] = useState('')
  return (
    <div className="onb">
      <div className="onb-glow" />
      {step === 0 && (
        <div className="onb-card fade">
          <div className="logo-mark"><Icon d="heart" size={30} stroke={1.6} /></div>
          <p className="eyebrow">Bienvenida a</p>
          <h1 className="display">Fórmula del<br /><em>Amor Verdadero</em></h1>
          <p className="lead">El programa que te enseña a despertar las 5 químicas del amor: ilusión, bienestar, emoción, atención y vínculo.</p>
          <ul className="onb-list">
            <li><Icon d="book" size={18} /> {ALL_IDS.length} lecciones en 6 módulos y 5 técnicas</li>
            <li><Icon d="cal" size={18} /> Plan guiado de 21 días</li>
            <li><Icon d="gift" size={18} /> 4 bonos exclusivos</li>
          </ul>
          <button className="btn primary" onClick={() => setStep(1)}>Comenzar</button>
        </div>
      )}
      {step === 1 && (
        <form className="onb-card fade" onSubmit={(e) => { e.preventDefault(); name.trim() && setStep(2) }}>
          <p className="eyebrow">Paso 1 de 2</p>
          <h2 className="display sm">¿Cómo te llamas?</h2>
          <input className="input" autoFocus placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} />
          <button className="btn primary" disabled={!name.trim()}>Continuar</button>
        </form>
      )}
      {step === 2 && (
        <div className="onb-card fade">
          <p className="eyebrow">Paso 2 de 2</p>
          <h2 className="display sm">¿Cuál es tu situación hoy?</h2>
          <p className="muted" style={{ marginTop: -8, marginBottom: 14 }}>Personalizamos tu plan de 21 días según tu respuesta.</p>
          <Situations value={situation} onChange={setSituation} />
          <button className="btn primary" disabled={!situation} onClick={() => onDone({ name: name.trim(), situation, start: today() })}>
            Entrar a mi programa
          </button>
        </div>
      )}
    </div>
  )
}

function Situations({ value, onChange }) {
  return (
    <div className="choices">
      {SITUATIONS.map(([id, t, d]) => (
        <button key={id} className={'choice' + (value === id ? ' on' : '')} onClick={() => onChange(id)}>
          <strong>{t}</strong><span>{d}</span>
        </button>
      ))}
    </div>
  )
}

/* ---------- Inicio ---------- */
function Home({ ctx }) {
  const { s, done, push, update, activity, go } = ctx
  const counts = getCounts(s, done)
  const pct = Math.round((counts.lessons / PROGRAM_IDS.length) * 100)
  const challenge = DAILY_CHALLENGES[Math.floor(Date.now() / 864e5) % DAILY_CHALLENGES.length]
  const challengeDone = (s.challenges || {})[today()]
  const next = PROGRAM_IDS.find((id) => !done.has(id))
  const nextL = next && LESSONS[next]
  const track = PLAN[s.user.situation]
  const planDone = (s.plan || {})[s.user.situation] || []
  const planIdx = track.findIndex((_, i) => !planDone.includes(i))
  const intro = { soltera: 'Hoy damos un paso más hacia el amor que mereces.', pareja: 'Hoy encendemos un poco más la chispa.', recuperar: 'Hoy te enfocas en ti y en lo que sí puedes controlar.' }[s.user.situation]

  return (
    <>
      <header className="hero">
        <div className="hero-top">
          <p className="eyebrow light">Hola, {s.user.name}</p>
          <button className="avatar" onClick={() => go('perfil')} aria-label="Mi perfil">{s.user.name[0]?.toUpperCase()}</button>
        </div>
        <h1 className="display light">{intro}</h1>
        <div className="hero-stats">
          <Ring pct={pct} />
          <div className="hero-stats-txt">
            <strong>{pct}% del programa</strong>
            <span><Icon d="flame" size={15} /> {counts.streak} {counts.streak === 1 ? 'día' : 'días'} de racha</span>
          </div>
        </div>
      </header>

      <section className="pad">
        {planIdx >= 0 && (
          <button className="plan-card" onClick={() => go('plan')}>
            <span className="plan-day"><small>Día</small>{planIdx + 1}</span>
            <span className="continue-txt">
              <small>Tu plan de 21 días · {track[planIdx][0]}</small>
              <strong>{track[planIdx][1]}</strong>
            </span>
            <Icon d="arrow" />
          </button>
        )}

        <div className={'challenge' + (challengeDone ? ' ok' : '')}>
          <p className="eyebrow">Reto del día</p>
          <p className="challenge-text">{challenge}</p>
          <button className={'btn ' + (challengeDone ? 'ghost' : 'primary')} onClick={() => {
            const c = { ...(s.challenges || {}) }
            challengeDone ? delete c[today()] : (c[today()] = true)
            update({ challenges: c })
            if (!challengeDone) activity()
          }}>
            {challengeDone ? <><Icon d="check" size={18} /> ¡Cumplido!</> : 'Marcar como cumplido'}
          </button>
        </div>

        <button className="sos-banner" onClick={() => push({ type: 'sos' })}>
          <Icon d="sos" />
          <span><strong>¿Un momento difícil?</strong><small>No responde, una pelea, ansiedad… Abre el SOS.</small></span>
          <Icon d="arrow" size={18} />
        </button>

        {nextL && (
          <>
            <h3 className="section-title">Continúa donde lo dejaste</h3>
            <button className="continue" onClick={() => push({ type: 'lesson', id: nextL.id })}>
              <span className="badge" style={{ background: nextL.parent.hue }}>{nextL.parent.n}</span>
              <span className="continue-txt">
                <small>{nextL.parent.title} · {nextL.min} min</small>
                <strong>{nextL.title}</strong>
              </span>
              <Icon d="arrow" />
            </button>
          </>
        )}

        <h3 className="section-title">Las 5 químicas del amor</h3>
        <div className="chips">
          {MODULES.slice(1).map((m) => (
            <button key={m.id} className="chem" style={{ '--c': m.hue }} onClick={() => push({ type: 'module', mod: m })}>
              <span className="chem-n">{m.n}</span>
              <strong>{m.title}</strong>
              <small>{m.subtitle}</small>
            </button>
          ))}
        </div>

        <h3 className="section-title">Accesos rápidos</h3>
        <div className="quick">
          <button onClick={() => push({ type: 'quiz' })}><Icon d="compass" /><span>Test</span></button>
          <button onClick={() => push({ type: 'messages' })}><Icon d="chat" /><span>Mensajes</span></button>
          <button onClick={() => push({ type: 'scripts' })}><Icon d="script" /><span>Guiones</span></button>
          <button onClick={() => push({ type: 'journal' })}><Icon d="pen" /><span>Diario</span></button>
        </div>
      </section>
    </>
  )
}

function Ring({ pct }) {
  const r = 26, c = 2 * Math.PI * r
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" className="ring">
      <circle cx="32" cy="32" r={r} stroke="rgba(255,255,255,.18)" strokeWidth="6" fill="none" />
      <circle cx="32" cy="32" r={r} stroke="#E9C8A6" strokeWidth="6" fill="none" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c - (c * pct) / 100} transform="rotate(-90 32 32)" />
      <text x="32" y="37" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">{pct}%</text>
    </svg>
  )
}

/* ---------- Programa ---------- */
function Program({ ctx }) {
  const { done, push } = ctx
  const [q, setQ] = useState('')
  const results = q.trim().length > 1 ? SEARCH.filter(([, t]) => t.includes(q.trim().toLowerCase())).map(([id]) => LESSONS[id]) : null
  return (
    <>
      <PageHead eyebrow="Programa principal" title="Fórmula del Amor Verdadero" sub={`6 módulos · 5 técnicas · ${ALL_IDS.length} lecciones`} />
      <section className="pad">
        <label className="search">
          <Icon d="search" size={19} />
          <input placeholder="Buscar: beso, celos, mensaje…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>

        {results ? (
          <div className="list" style={{ marginTop: 14 }}>
            {results.length === 0 && <p className="muted center">Sin resultados para "{q}".</p>}
            {results.map((l) => <LessonRow key={l.id} l={l} done={done} push={push} sub={`${l.kind} · ${l.parent.title}`} />)}
          </div>
        ) : (
          <>
            <h3 className="section-title">Módulos</h3>
            <div className="list">
              {MODULES.map((m) => <ModuleRow key={m.id} m={m} done={done} push={push} />)}
            </div>
            <h3 className="section-title">Técnicas avanzadas</h3>
            <div className="list">
              {TECHNIQUES.map((t) => <ModuleRow key={t.id} m={t} done={done} push={push} gold />)}
            </div>
          </>
        )}
      </section>
    </>
  )
}

function ModuleRow({ m, done, push, gold }) {
  const c = m.lessons.filter((l) => done.has(l.id)).length
  return (
    <button className="row" onClick={() => push({ type: 'module', mod: m })}>
      {gold ? <span className="badge gold"><Icon d="star" size={18} /></span> : <span className="badge" style={{ background: m.hue }}>{m.n}</span>}
      <span className="row-txt">
        <strong>{m.title}</strong>
        <small>{m.subtitle} · {m.lessons.length} lecciones</small>
        <span className="bar"><i style={{ width: `${(c / m.lessons.length) * 100}%`, background: m.hue || 'var(--gold)' }} /></span>
      </span>
      {c === m.lessons.length ? <span className="ok-dot"><Icon d="check" size={16} /></span> : <Icon d="arrow" />}
    </button>
  )
}

function LessonRow({ l, done, push, sub, i }) {
  return (
    <button className="row" onClick={() => push({ type: 'lesson', id: l.id })}>
      <span className={'num' + (done.has(l.id) ? ' ok' : '')}>{done.has(l.id) ? <Icon d="check" size={16} /> : i ?? <Icon d="book" size={15} />}</span>
      <span className="row-txt"><strong>{l.title}</strong><small>{sub || `${l.min} min de lectura`}</small></span>
      <Icon d="arrow" />
    </button>
  )
}

function ModuleView({ mod, ctx }) {
  const { done, push, pop } = ctx
  const c = mod.lessons.filter((l) => done.has(l.id)).length
  return (
    <>
      <div className="mod-hero" style={{ '--c': mod.hue || '#8A5A33' }}>
        <BackBtn onClick={pop} light />
        <span className="mod-n">{mod.n || mod.tag || '★'}</span>
        <h1 className="display light">{mod.title}</h1>
        <p className="lead light">{mod.subtitle}</p>
        <p className="mod-progress">{c} de {mod.lessons.length} lecciones completadas</p>
      </div>
      <section className="pad">
        <div className="list">
          {mod.lessons.map((l, i) => <LessonRow key={l.id} l={l} done={done} push={push} i={i + 1} />)}
        </div>
      </section>
    </>
  )
}

function LessonView({ id, ctx }) {
  const { s, done, toggleDone, pop, push, update } = ctx
  const l = LESSONS[id]
  const isDone = done.has(id)
  const fav = (s.favs || []).includes(id)
  const nextL = l.parent.lessons?.[l.idx + 1]
  const [speaking, setSpeaking] = useState(false)
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

  const speak = () => {
    const synth = window.speechSynthesis
    if (speaking) { synth.cancel(); setSpeaking(false); return }
    const u = new SpeechSynthesisUtterance(l.title + '. ' + lessonText(l) + '. Ejercicio práctico: ' + (l.exercise || ''))
    u.lang = 'es-ES'
    u.rate = 0.95
    const v = synth.getVoices().find((x) => x.lang.startsWith('es'))
    if (v) u.voice = v
    u.onend = () => setSpeaking(false)
    synth.cancel(); synth.speak(u); setSpeaking(true)
  }
  const toggleFav = () => update((p) => {
    const f = new Set(p.favs || [])
    f.has(id) ? f.delete(id) : f.add(id)
    return { favs: [...f] }
  })

  return (
    <article className="lesson">
      <div className="lesson-top">
        <BackBtn onClick={pop} />
        <p className="eyebrow">{l.kind} · {l.parent.title}</p>
      </div>
      <h1 className="display">{l.title}</h1>
      <div className="lesson-actions">
        <span className="meta">{l.min} min de lectura</span>
        {canSpeak && (
          <button className={'pill-btn' + (speaking ? ' on' : '')} onClick={speak}>
            <Icon d={speaking ? 'stop' : 'play'} size={14} fill="currentColor" stroke={0} /> {speaking ? 'Detener' : 'Escuchar'}
          </button>
        )}
        <button className={'pill-btn' + (fav ? ' on' : '')} onClick={toggleFav} aria-pressed={fav}>
          <Icon d="star" size={15} fill={fav ? 'currentColor' : 'none'} /> {fav ? 'Guardada' : 'Guardar'}
        </button>
      </div>
      <div className="prose">
        {l.blocks.map((b, i) =>
          b.p ? <p key={i}>{b.p}</p>
          : b.h ? <h3 key={i}>{b.h}</h3>
          : b.quote ? <blockquote key={i}>{b.quote}</blockquote>
          : b.tip ? <div key={i} className="tip"><Icon d="heart" size={18} /><span>{b.tip}</span></div>
          : b.list ? <ul key={i}>{b.list.map((x, j) => <li key={j}>{x}</li>)}</ul>
          : null
        )}
      </div>
      {l.exercise && (
        <div className="exercise">
          <p className="eyebrow">Ejercicio práctico</p>
          <p>{l.exercise}</p>
          <textarea className="input area sm" placeholder="Mis notas para esta lección…" value={(s.notes || {})[id] || ''}
            onChange={(e) => { const v = e.target.value; update((p) => ({ notes: { ...(p.notes || {}), [id]: v } })) }} />
        </div>
      )}
      <button className={'btn ' + (isDone ? 'ghost' : 'primary')} onClick={() => toggleDone(id)}>
        {isDone ? <><Icon d="check" size={18} /> Lección completada</> : 'Marcar como completada'}
      </button>
      {nextL && (
        <button className="btn ghost" onClick={() => { pop(); push({ type: 'lesson', id: nextL.id }) }}>
          Siguiente: {nextL.title}
        </button>
      )}
    </article>
  )
}

/* ---------- Plan de 21 días ---------- */
function Plan({ ctx }) {
  const { s, update, push, activity } = ctx
  const sit = s.user.situation
  const track = PLAN[sit]
  const planDone = (s.plan || {})[sit] || []
  const current = track.findIndex((_, i) => !planDone.includes(i))
  const [open, setOpen] = useState(current)
  const toggle = (i) => {
    const has = planDone.includes(i)
    update((p) => ({ plan: { ...(p.plan || {}), [sit]: has ? planDone.filter((x) => x !== i) : [...planDone, i] } }))
    if (!has) { activity(); setOpen(i + 1 < track.length ? i + 1 : null) }
  }
  return (
    <>
      <PageHead eyebrow="Mi plan" title="21 días de transformación" sub={`Ruta: ${SITUATIONS.find((x) => x[0] === sit)[1]} · ${planDone.length}/21 días`} />
      <section className="pad">
        <div className="bar big"><i style={{ width: `${(planDone.length / 21) * 100}%` }} /></div>
        {current === -1 && <div className="tip" style={{ marginTop: 16 }}><Icon d="trophy" size={18} /><span>¡Completaste los 21 días! Puedes repetir el plan o cambiar de ruta en tu perfil.</span></div>}
        {PLAN_WEEKS.map((w, wi) => (
          <div key={w}>
            <h3 className="section-title">{w}</h3>
            <div className="days">
              {track.slice(wi * 7, wi * 7 + 7).map((d, k) => {
                const i = wi * 7 + k
                const isDone = planDone.includes(i)
                const isOpen = open === i
                return (
                  <div key={i} className={'day' + (isDone ? ' done' : '') + (i === current ? ' current' : '') + (isOpen ? ' open' : '')}>
                    <button className="day-head" onClick={() => setOpen(isOpen ? null : i)}>
                      <span className="day-n">{isDone ? <Icon d="check" size={16} /> : i + 1}</span>
                      <span className="row-txt"><strong>{d[0]}</strong>{!isOpen && <small>{d[1]}</small>}</span>
                      {i === current && !isOpen && <span className="today-tag">Hoy</span>}
                    </button>
                    {isOpen && (
                      <div className="day-body fade">
                        <p>{d[1]}</p>
                        {d[2] && LESSONS[d[2]] && (
                          <button className="link" onClick={() => push({ type: 'lesson', id: d[2] })}>Lección: {LESSONS[d[2]].title} →</button>
                        )}
                        {!d[2] && <button className="link" onClick={() => push({ type: 'journal', prompt: d[1] })}>Abrir mi diario →</button>}
                        <button className={'btn sm ' + (isDone ? 'ghost' : 'primary')} onClick={() => toggle(i)}>
                          {isDone ? 'Desmarcar' : 'Marcar día como hecho'}
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </section>
    </>
  )
}

/* ---------- Bonos ---------- */
function Bonuses({ ctx }) {
  const { done, push } = ctx
  const total = BONUSES.reduce((a, b) => a + b.value, 0)
  const doneCount = PROGRAM_IDS.filter((id) => done.has(id)).length
  return (
    <>
      <PageHead eyebrow="Tus regalos" title="Bonos exclusivos" sub={`Incluidos en tu acceso · valor total $${total}`} />
      <section className="pad">
        {BONUSES.map((b) => {
          const locked = b.unlockAfter && doneCount < b.unlockAfter
          return (
            <div key={b.id} className={'bonus' + (locked ? ' locked' : '')}>
              <div className="bonus-head">
                <span className="tag">{b.tag}</span>
                <span className="price">Valor ${b.value}</span>
              </div>
              <h3 className="display xs">{b.title}</h3>
              <p className="muted">{b.subtitle}</p>
              {locked ? (
                <div className="locked-note">
                  <Icon d="lock" size={18} />
                  <span>Se desbloquea al completar {b.unlockAfter} lecciones del programa ({doneCount}/{b.unlockAfter}).</span>
                </div>
              ) : b.signs ? (
                <button className="btn primary sm" onClick={() => push({ type: 'signs' })}>Ver los 12 signos</button>
              ) : (
                <div className="mini-list">
                  {b.lessons.map((l) => (
                    <button key={l.id} onClick={() => push({ type: 'lesson', id: l.id })}>
                      <span className={'num sm' + (done.has(l.id) ? ' ok' : '')}>{done.has(l.id) ? <Icon d="check" size={14} /> : '•'}</span>
                      {l.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </section>
    </>
  )
}

function SignsView({ ctx }) {
  const [open, setOpen] = useState(null)
  const sign = SIGNS.find((x) => x.n === open)
  return (
    <>
      <TopBar ctx={ctx} label="Bono · Signos de Pasión" />
      <PageHead title="¿Cuál es su signo?" sub="Una guía divertida para inspirar tus próximos gestos. Úsala como juego, no como regla." />
      <section className="pad">
        {sign && (
          <div className="sign-detail fade" key={sign.n}>
            <div className="bonus-head"><span className="tag">{sign.el}</span><span className="muted" style={{ margin: 0 }}>{sign.d}</span></div>
            <h2 className="display sm" style={{ marginTop: 8 }}>{sign.n}</h2>
            <dl>
              <dt>Lo que lo enamora</dt><dd>{sign.love}</dd>
              <dt>Cita ideal</dt><dd>{sign.date}</dd>
              <dt>Lo que lo aleja</dt><dd>{sign.avoid}</dd>
              <dt>Mensaje para enviarle</dt><dd className="msg">"{sign.msg}"</dd>
            </dl>
          </div>
        )}
        <div className="signs">
          {SIGNS.map((x) => (
            <button key={x.n} className={'sign' + (open === x.n ? ' on' : '')} onClick={() => { setOpen(x.n); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
              <strong>{x.n}</strong><span>{x.d}</span>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

/* ---------- Herramientas ---------- */
function Tools({ ctx }) {
  const { push } = ctx
  return (
    <>
      <PageHead eyebrow="Recursos" title="Pon la fórmula en práctica" sub="Úsalas cada vez que lo necesites." />
      <section className="pad">
        <div className="list">
          {[
            ['sos', 'sos', 'SOS: momentos difíciles', 'Qué hacer y qué no hacer, paso a paso'],
            ['quiz', 'compass', '¿Qué química le falta a tu relación?', 'Test de 6 preguntas'],
            ['messages', 'chat', 'Biblioteca de mensajes', `${Object.values(MESSAGES).flat().length} mensajes listos para enviar`],
            ['scripts', 'script', 'Guiones de conversación', 'Qué decir en las conversaciones difíciles'],
            ['journal', 'pen', 'Mi diario del amor', 'Ejercicios y reflexiones'],
            ['favorites', 'star', 'Lecciones guardadas', 'Tus favoritas para releer'],
          ].map(([t, ic, title, sub]) => (
            <button key={t} className="row" onClick={() => push({ type: t })}>
              <span className={'badge ' + (t === 'sos' ? 'red' : 'soft')}><Icon d={ic} size={20} /></span>
              <span className="row-txt"><strong>{title}</strong><small>{sub}</small></span>
              <Icon d="arrow" />
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

function SosView({ ctx }) {
  const [open, setOpen] = useState(null)
  const item = SOS.find((x) => x.id === open)
  if (item) return (
    <>
      <div className="lesson-top pad-x"><BackBtn onClick={() => setOpen(null)} /><p className="eyebrow">SOS</p></div>
      <PageHead title={item.title} />
      <section className="pad fade">
        <div className="tip"><Icon d="heart" size={18} /><span>{item.calm}</span></div>
        <h3 className="section-title">Haz esto</h3>
        <ol className="steps-list">{item.do.map((x, i) => <li key={i}><span>{i + 1}</span>{x}</li>)}</ol>
        <h3 className="section-title">Evita esto</h3>
        <ul className="dont-list">{item.dont.map((x, i) => <li key={i}>{x}</li>)}</ul>
        {item.message && (<><h3 className="section-title">Si quieres escribirle</h3><CopyBubble text={item.message} /></>)}
      </section>
    </>
  )
  return (
    <>
      <TopBar ctx={ctx} label="SOS" />
      <PageHead title="¿Qué está pasando?" sub="Elige tu situación. Primero calma, después acción." />
      <section className="pad">
        <div className="list">
          {SOS.map((x) => (
            <button key={x.id} className="row" onClick={() => setOpen(x.id)}>
              <span className="badge red"><Icon d="sos" size={19} /></span>
              <span className="row-txt"><strong>{x.title}</strong></span>
              <Icon d="arrow" />
            </button>
          ))}
        </div>
        <p className="disclaimer">Si estás en peligro o vives violencia, contacta a los servicios de emergencia de tu país.</p>
      </section>
    </>
  )
}

function ScriptsView({ ctx }) {
  const [open, setOpen] = useState(SCRIPTS[0].id)
  return (
    <>
      <TopBar ctx={ctx} label="Guiones" />
      <PageHead title="Guiones de conversación" sub="Estructuras para las conversaciones que más cuestan. Adáptalas a tus palabras." />
      <section className="pad">
        <div className="list">
          {SCRIPTS.map((sc) => (
            <div key={sc.id} className={'script' + (open === sc.id ? ' open' : '')}>
              <button className="day-head" onClick={() => setOpen(open === sc.id ? null : sc.id)}>
                <span className="badge soft"><Icon d="script" size={19} /></span>
                <span className="row-txt"><strong>{sc.title}</strong><small>{sc.when}</small></span>
              </button>
              {open === sc.id && (
                <ol className="script-lines fade">
                  {sc.lines.map(([k, v], i) => <li key={i}><small>{i + 1}. {k}</small><p>{v}</p></li>)}
                </ol>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function QuizView({ ctx }) {
  const [i, setI] = useState(0)
  const [score, setScore] = useState({})
  const finished = i >= QUIZ.length
  const result = useMemo(() => {
    const top = Object.entries(score).sort((a, b) => b[1] - a[1])[0]
    return MODULES.find((m) => m.id === (top ? top[0] : 'dopamina'))
  }, [score])
  useEffect(() => { if (finished) ctx.update({ quiz: result.id }) }, [finished])

  return (
    <>
      <TopBar ctx={ctx} label="Test de química" />
      <section className="pad">
        {!finished ? (
          <div className="quiz fade" key={i}>
            <div className="steps">{QUIZ.map((_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</div>
            <h2 className="display sm">{QUIZ[i].q}</h2>
            <div className="choices">
              {QUIZ[i].a.map(([t, h]) => (
                <button key={t} className="choice" onClick={() => { if (h) setScore((sc) => ({ ...sc, [h]: (sc[h] || 0) + 1 })); setI(i + 1) }}>
                  <strong>{t}</strong>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="result fade" style={{ '--c': result.hue }}>
            <p className="eyebrow light">Tu relación necesita más</p>
            <h2 className="display light">{result.title}</h2>
            <p className="lead light">{result.subtitle}</p>
            <button className="btn light" onClick={() => { ctx.pop(); ctx.push({ type: 'module', mod: result }) }}>Ir al módulo</button>
            <button className="link light" onClick={() => { setI(0); setScore({}) }}>Repetir el test</button>
          </div>
        )}
      </section>
    </>
  )
}

function CopyBubble({ text }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch {} }
  return (
    <>
      <div className="bubble fade" key={text}>{text}</div>
      <button className="btn primary" onClick={copy}><Icon d={copied ? 'check' : 'copy'} size={18} /> {copied ? 'Copiado' : 'Copiar mensaje'}</button>
    </>
  )
}

function MessagesView({ ctx }) {
  const cats = Object.keys(MESSAGES)
  const [cat, setCat] = useState(cats[0])
  const [k, setK] = useState(0)
  const list = MESSAGES[cat]
  return (
    <>
      <TopBar ctx={ctx} label="Biblioteca de mensajes" />
      <PageHead title="¿Qué quieres lograr?" sub="Personaliza las partes entre {llaves}. Un mensaje, sin insistir." />
      <section className="pad">
        <div className="pills">
          {cats.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => { setCat(c); setK(0) }}>{c}</button>)}
        </div>
        <CopyBubble text={list[k % list.length]} />
        <button className="btn ghost" onClick={() => setK(k + 1)}>Otra idea ({(k % list.length) + 1}/{list.length})</button>
      </section>
    </>
  )
}

function JournalView({ ctx, prompt }) {
  const { s, update, activity } = ctx
  const [text, setText] = useState('')
  const entries = s.journal || []
  return (
    <>
      <TopBar ctx={ctx} label="Mi diario" />
      <PageHead title="Mi diario del amor" sub="Solo tú puedes verlo. Se guarda en este dispositivo." />
      <section className="pad">
        {prompt && <div className="tip"><Icon d="pen" size={18} /><span>{prompt}</span></div>}
        <textarea className="input area" placeholder="¿Qué descubriste hoy?" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn primary" disabled={!text.trim()} onClick={() => { update({ journal: [{ d: today(), t: text.trim() }, ...entries] }); activity(); setText('') }}>
          Guardar entrada
        </button>
        <div className="entries">
          {entries.length === 0 && <p className="muted center">Todavía no hay entradas. Empieza con el ejercicio de tu última lección.</p>}
          {entries.map((e, i) => (
            <div key={i} className="entry">
              <small>{new Date(e.d + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long' })}</small>
              <p>{e.t}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function FavoritesView({ ctx }) {
  const { s, done, push } = ctx
  const favs = (s.favs || []).filter((id) => LESSONS[id])
  return (
    <>
      <TopBar ctx={ctx} label="Guardadas" />
      <PageHead title="Lecciones guardadas" sub="Toca la estrella en cualquier lección para guardarla aquí." />
      <section className="pad">
        <div className="list">
          {favs.length === 0 && <p className="muted center">Todavía no guardaste ninguna lección.</p>}
          {favs.map((id) => <LessonRow key={id} l={LESSONS[id]} done={done} push={push} sub={`${LESSONS[id].kind} · ${LESSONS[id].parent.title}`} />)}
        </div>
      </section>
    </>
  )
}

/* ---------- Perfil ---------- */
function Profile({ ctx }) {
  const { s, done, update } = ctx
  const c = getCounts(s, done)
  const quiz = s.quiz && MODULES.find((m) => m.id === s.quiz)
  return (
    <>
      <header className="profile-head">
        <span className="avatar big">{s.user.name[0]?.toUpperCase()}</span>
        <div>
          <p className="eyebrow">Mi perfil</p>
          <h1 className="display sm">{s.user.name}</h1>
          <p className="muted" style={{ margin: 0 }}>{SITUATIONS.find((x) => x[0] === s.user.situation)?.[1]}</p>
        </div>
      </header>
      <PageHead sub={`En el programa desde el ${new Date((s.user.start || today()) + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long' })}`} />
      <section className="pad">
        <div className="stats">
          <div><strong>{c.lessons}/{PROGRAM_IDS.length}</strong><span>Lecciones</span></div>
          <div><strong>{c.plan}/21</strong><span>Plan</span></div>
          <div><strong>{c.streak}</strong><span>Racha</span></div>
        </div>
        {quiz && <p className="muted" style={{ marginTop: 14 }}>Tu último test indicó que tu relación necesita más <strong style={{ color: quiz.hue }}>{quiz.title}</strong>.</p>}

        <Subscription />

        <h3 className="section-title">Logros</h3>
        <div className="achievements">
          {ACHIEVEMENTS.map((a) => {
            const ok = a.test(c)
            return (
              <div key={a.id} className={'ach' + (ok ? ' ok' : '')}>
                <span className="ach-icon"><Icon d={ok ? 'trophy' : 'lock'} size={20} /></span>
                <strong>{a.title}</strong>
                <small>{a.desc}</small>
              </div>
            )
          })}
        </div>

        <h3 className="section-title">Mi situación (ruta del plan)</h3>
        <Situations value={s.user.situation} onChange={(id) => update({ user: { ...s.user, situation: id } })} />

        <Support />

        <button className="btn ghost danger" onClick={() => { if (confirm('¿Borrar todo tu progreso de este dispositivo?')) { localStorage.removeItem(KEY); location.reload() } }}>
          Reiniciar mi progreso
        </button>
        <p className="disclaimer">
          Contenido educativo sobre relaciones. No sustituye la orientación de un profesional de la salud mental.
          Si vives una relación con violencia o control, busca ayuda: tu seguridad es lo primero.
        </p>
      </section>
    </>
  )
}

/* ---------- Comunes ---------- */
function PageHead({ eyebrow, title, sub }) {
  return (
    <header className="page-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="display">{title}</h1>
      {sub && <p className="muted">{sub}</p>}
    </header>
  )
}
function TopBar({ ctx, label }) {
  return <div className="lesson-top pad-x"><BackBtn onClick={ctx.pop} /><p className="eyebrow">{label}</p></div>
}
function BackBtn({ onClick, light }) {
  return <button className={'back' + (light ? ' light' : '')} onClick={onClick} aria-label="Volver"><Icon d="back" /></button>
}

/* ---------- Suscripción y soporte ---------- */
function Subscription() {
  const [confirmCancel, setConfirmCancel] = useState(false)
  const openPortal = () => window.open(SUBSCRIPTIONS_URL, '_blank', 'noopener')
  return (
    <>
      <h3 className="section-title">Mi suscripción</h3>
      <div className="sub-card">
        <div className="sub-top">
          <span className="badge gold"><Icon d="card" size={20} /></span>
          <div className="row-txt">
            <strong>{PLAN_NAME}</strong>
            <small>Acceso completo · {PLAN_PRICE}</small>
          </div>
        </div>
        <ul className="sub-perks">
          <li><Icon d="check" size={16} /> {ALL_IDS.length} lecciones, plan de 21 días y 4 bonos</li>
          <li><Icon d="check" size={16} /> Garantía de devolución de 60 días</li>
          <li><Icon d="check" size={16} /> Pagos procesados de forma segura por Stripe</li>
        </ul>
        <button className="btn primary" onClick={openPortal}>
          <Icon d="ext" size={18} /> Ver mis suscripciones
        </button>
        <p className="sub-note">
          Abrirás Link, la cuenta segura de Stripe para compradores. Inicia sesión con el email con el que pagaste
          y entra en <strong>Recurring</strong> (Suscripciones): ahí verás tus suscripciones activas, la fecha de renovación
          y la opción <strong>Manage subscription</strong> para cancelar.
        </p>
        {!confirmCancel ? (
          <button className="btn ghost danger-soft" onClick={() => setConfirmCancel(true)}>Cancelar mi suscripción</button>
        ) : (
          <div className="cancel-box fade">
            <strong>¿Segura que quieres cancelar?</strong>
            <p>Perderás el acceso al programa, al plan de 21 días y a los bonos al final del periodo que ya pagaste. Tu progreso se mantiene en este dispositivo.</p>
            <button className="btn primary" onClick={() => setConfirmCancel(false)}>Quiero seguir</button>
            <button className="btn ghost danger-soft" onClick={openPortal}>Continuar con la cancelación</button>
            <p className="sub-note">
              ¿No ves la opción de cancelar o tu suscripción no aparece? Escríbenos a{' '}
              <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Cancelar mi suscripción')}`}>{SUPPORT_EMAIL}</a>{' '}
              con el email de tu compra y la cancelamos por ti.
            </p>
          </div>
        )}
      </div>
    </>
  )
}

const FAQ = [
  ['¿Cómo cancelo mi suscripción?', `Toca "Cancelar mi suscripción" arriba. Se abrirá Link (Stripe): inicia sesión con el email de tu compra, ve a Recurring, elige la suscripción y toca Manage subscription. Si no aparece, escríbenos a ${SUPPORT_EMAIL}.`],
  ['¿Cuándo se me cobra?', 'El cobro se realiza en la fecha indicada en tu email de bienvenida. Puedes ver la fecha exacta de tu próximo cobro en Link (Stripe), sección Recurring.'],
  ['¿Cómo pido un reembolso?', `Tienes 60 días de garantía. Escribe a ${SUPPORT_EMAIL} con el email de tu compra y te ayudamos.`],
  ['¿Mi progreso se guarda?', 'Sí, en este dispositivo. Si cambias de celular o borras los datos del navegador, el progreso empieza de cero.'],
]

function Support() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <h3 className="section-title">Ayuda y soporte</h3>
      <a className="support-card" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Ayuda - Fórmula del Amor Verdadero')}`}>
        <span className="badge soft"><Icon d="mail" size={20} /></span>
        <span className="row-txt"><strong>Escríbenos</strong><small>{SUPPORT_EMAIL.split('@')[0]}<wbr />@{SUPPORT_EMAIL.split('@')[1]}</small></span>
        <Icon d="arrow" />
      </a>
      <p className="sub-note">Respondemos en hasta 48 horas hábiles.</p>
      <div className="faq">
        {FAQ.map(([q, a], i) => (
          <div key={i} className={'faq-item' + (open === i ? ' open' : '')}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <Icon d="help" size={18} /><span>{q}</span>
            </button>
            {open === i && <p className="fade">{a}</p>}
          </div>
        ))}
      </div>
    </>
  )
}
