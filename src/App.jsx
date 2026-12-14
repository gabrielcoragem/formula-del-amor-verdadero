import { useEffect, useMemo, useState } from 'react'
import { MODULES, TECHNIQUES, DAILY_CHALLENGES } from './data/program.js'
import { BONUSES, QUIZ, MESSAGES } from './data/bonuses.js'

const KEY = 'fav_state_v1'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
const today = () => new Date().toISOString().slice(0, 10)

// Índice de todas las lecciones con su "padre"
const LESSONS = {}
for (const m of MODULES) m.lessons.forEach((l, i) => (LESSONS[l.id] = { ...l, parent: m, idx: i, kind: 'Módulo' }))
for (const t of TECHNIQUES) t.lessons.forEach((l, i) => (LESSONS[l.id] = { ...l, parent: t, idx: i, kind: 'Técnica' }))
for (const b of BONUSES) (b.lessons || []).forEach((l, i) => (LESSONS[l.id] = { ...l, parent: b, idx: i, kind: 'Bono' }))
const PROGRAM_IDS = MODULES.flatMap((m) => m.lessons.map((l) => l.id))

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
}
const Icon = ({ d, size = 22, stroke = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={I[d]} />
  </svg>
)

/* ---------- App ---------- */
export default function App() {
  const [s, setS] = useState(load)
  const [tab, setTab] = useState('inicio')
  const [stack, setStack] = useState([])

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(s)) }, [s])
  useEffect(() => { window.scrollTo(0, 0) }, [tab, stack.length])

  const done = new Set(s.done || [])
  const update = (patch) => setS((p) => ({ ...p, ...patch }))
  const push = (v) => setStack((st) => [...st, v])
  const pop = () => setStack((st) => st.slice(0, -1))
  const toggleDone = (id) => {
    const n = new Set(done)
    n.has(id) ? n.delete(id) : n.add(id)
    update({ done: [...n] })
  }

  if (!s.user) return <Onboarding onDone={(user) => update({ user, done: [], journal: [] })} />

  const ctx = { s, done, update, push, pop, toggleDone, setTab }
  const view = stack[stack.length - 1]

  return (
    <div className="app">
      {view ? (
        <div className="screen" key={stack.length}>
          <View view={view} ctx={ctx} />
        </div>
      ) : (
        <div className="screen" key={tab}>
          {tab === 'inicio' && <Home ctx={ctx} />}
          {tab === 'programa' && <Program ctx={ctx} />}
          {tab === 'bonos' && <Bonuses ctx={ctx} />}
          {tab === 'herramientas' && <Tools ctx={ctx} />}
          {tab === 'perfil' && <Profile ctx={ctx} />}
        </div>
      )}
      <nav className="tabbar" aria-label="Navegación principal">
        {[
          ['inicio', 'home', 'Inicio'],
          ['programa', 'book', 'Programa'],
          ['bonos', 'gift', 'Bonos'],
          ['herramientas', 'spark', 'Herramientas'],
          ['perfil', 'user', 'Perfil'],
        ].map(([id, ic, label]) => (
          <button key={id} className={tab === id && !view ? 'on' : ''} onClick={() => { setStack([]); setTab(id) }}>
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
    case 'journal': return <JournalView ctx={ctx} />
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
          <div className="choices">
            {SITUATIONS.map(([id, t, d]) => (
              <button key={id} className={'choice' + (situation === id ? ' on' : '')} onClick={() => setSituation(id)}>
                <strong>{t}</strong><span>{d}</span>
              </button>
            ))}
          </div>
          <button className="btn primary" disabled={!situation} onClick={() => onDone({ name: name.trim(), situation, start: today() })}>
            Entrar a mi programa
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------- Inicio ---------- */
function Home({ ctx }) {
  const { s, done, push, update, setTab } = ctx
  const pct = Math.round((PROGRAM_IDS.filter((id) => done.has(id)).length / PROGRAM_IDS.length) * 100)
  const dayIdx = Math.floor(Date.now() / 864e5) % DAILY_CHALLENGES.length
  const challenge = DAILY_CHALLENGES[dayIdx]
  const challengeDone = (s.challenges || {})[today()]
  const next = PROGRAM_IDS.find((id) => !done.has(id))
  const nextL = next && LESSONS[next]
  const streak = Object.keys(s.challenges || {}).length
  const intro = { soltera: 'Hoy damos un paso más hacia el amor que mereces.', pareja: 'Hoy encendemos un poco más la chispa.', recuperar: 'Hoy te enfocas en ti y en lo que sí puedes controlar.' }[s.user.situation]

  return (
    <>
      <header className="hero">
        <p className="eyebrow light">Hola, {s.user.name}</p>
        <h1 className="display light">{intro}</h1>
        <div className="hero-stats">
          <Ring pct={pct} />
          <div>
            <strong>{pct}% del programa</strong>
            <span>{streak} {streak === 1 ? 'reto cumplido' : 'retos cumplidos'}</span>
          </div>
        </div>
      </header>

      <section className="pad">
        <div className={'challenge' + (challengeDone ? ' ok' : '')}>
          <p className="eyebrow">Reto del día</p>
          <p className="challenge-text">{challenge}</p>
          <button className={'btn ' + (challengeDone ? 'ghost' : 'primary')} onClick={() => {
            const c = { ...(s.challenges || {}) }
            challengeDone ? delete c[today()] : (c[today()] = true)
            update({ challenges: c })
          }}>
            {challengeDone ? <><Icon d="check" size={18} /> ¡Cumplido!</> : 'Marcar como cumplido'}
          </button>
        </div>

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
          <button onClick={() => push({ type: 'quiz' })}><Icon d="compass" /><span>Test de química</span></button>
          <button onClick={() => push({ type: 'messages' })}><Icon d="chat" /><span>Mensajes</span></button>
          <button onClick={() => push({ type: 'journal' })}><Icon d="pen" /><span>Mi diario</span></button>
          <button onClick={() => setTab('bonos')}><Icon d="gift" /><span>Mis bonos</span></button>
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
  return (
    <>
      <PageHead eyebrow="Programa principal" title="Fórmula del Amor Verdadero" sub="6 módulos para despertar las 5 químicas del amor." />
      <section className="pad">
        <div className="list">
          {MODULES.map((m) => {
            const c = m.lessons.filter((l) => done.has(l.id)).length
            return (
              <button key={m.id} className="row" onClick={() => push({ type: 'module', mod: m })}>
                <span className="badge" style={{ background: m.hue }}>{m.n}</span>
                <span className="row-txt">
                  <strong>{m.title}</strong>
                  <small>{m.subtitle}</small>
                  <span className="bar"><i style={{ width: `${(c / m.lessons.length) * 100}%`, background: m.hue }} /></span>
                </span>
                {c === m.lessons.length ? <span className="ok-dot"><Icon d="check" size={16} /></span> : <Icon d="arrow" />}
              </button>
            )
          })}
        </div>

        <h3 className="section-title">Técnicas avanzadas</h3>
        <div className="list">
          {TECHNIQUES.map((t) => (
            <button key={t.id} className="row" onClick={() => push({ type: 'lesson', id: t.lessons[0].id })}>
              <span className="badge gold"><Icon d="star" size={18} /></span>
              <span className="row-txt"><strong>{t.title}</strong><small>{t.subtitle}</small></span>
              {done.has(t.lessons[0].id) ? <span className="ok-dot"><Icon d="check" size={16} /></span> : <Icon d="arrow" />}
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

function ModuleView({ mod, ctx }) {
  const { done, push, pop } = ctx
  return (
    <>
      <div className="mod-hero" style={{ '--c': mod.hue }}>
        <BackBtn onClick={pop} light />
        <span className="mod-n">{mod.n}</span>
        <h1 className="display light">{mod.title}</h1>
        <p className="lead light">{mod.subtitle}</p>
      </div>
      <section className="pad">
        <div className="list">
          {mod.lessons.map((l, i) => (
            <button key={l.id} className="row" onClick={() => push({ type: 'lesson', id: l.id })}>
              <span className={'num' + (done.has(l.id) ? ' ok' : '')}>{done.has(l.id) ? <Icon d="check" size={16} /> : i + 1}</span>
              <span className="row-txt"><strong>{l.title}</strong><small>{l.min} min de lectura</small></span>
              <Icon d="arrow" />
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

function LessonView({ id, ctx }) {
  const { done, toggleDone, pop, push } = ctx
  const l = LESSONS[id]
  const isDone = done.has(id)
  const nextL = l.parent.lessons?.[l.idx + 1]
  return (
    <article className="lesson">
      <div className="lesson-top">
        <BackBtn onClick={pop} />
        <p className="eyebrow">{l.kind} · {l.parent.title}</p>
      </div>
      <h1 className="display">{l.title}</h1>
      <p className="meta">{l.min} min de lectura</p>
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
          <button className="link" onClick={() => push({ type: 'journal', prompt: l.exercise })}>Escribir en mi diario →</button>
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
  const b = BONUSES.find((x) => x.id === 'signos')
  const [open, setOpen] = useState(null)
  return (
    <>
      <div className="lesson-top pad-x"><BackBtn onClick={ctx.pop} /><p className="eyebrow">Bono · Signos de Pasión</p></div>
      <PageHead title="¿Cuál es su signo?" sub="Una guía divertida para inspirar tus próximos gestos. Úsala como juego, no como regla." />
      <section className="pad">
        <div className="signs">
          {b.signs.map(([n, t]) => (
            <button key={n} className={'sign' + (open === n ? ' on' : '')} onClick={() => setOpen(open === n ? null : n)}>
              <strong>{n}</strong>
              {open === n && <span>{t}</span>}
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
      <PageHead eyebrow="Herramientas" title="Pon la fórmula en práctica" sub="Usa estas herramientas todos los días." />
      <section className="pad">
        <div className="list">
          {[
            ['quiz', 'compass', '¿Qué química le falta a tu relación?', 'Test de 6 preguntas'],
            ['messages', 'chat', 'Generador de mensajes', 'Ideas listas para enviar'],
            ['journal', 'pen', 'Mi diario del amor', 'Ejercicios y reflexiones'],
          ].map(([t, ic, title, sub]) => (
            <button key={t} className="row" onClick={() => push({ type: t })}>
              <span className="badge soft"><Icon d={ic} size={20} /></span>
              <span className="row-txt"><strong>{title}</strong><small>{sub}</small></span>
              <Icon d="arrow" />
            </button>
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

  return (
    <>
      <div className="lesson-top pad-x"><BackBtn onClick={ctx.pop} /><p className="eyebrow">Test de química</p></div>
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

function MessagesView({ ctx }) {
  const cats = Object.keys(MESSAGES)
  const [cat, setCat] = useState(cats[0])
  const [k, setK] = useState(0)
  const [copied, setCopied] = useState(false)
  const msg = MESSAGES[cat][k % MESSAGES[cat].length]
  const copy = async () => {
    try { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch {}
  }
  return (
    <>
      <div className="lesson-top pad-x"><BackBtn onClick={ctx.pop} /><p className="eyebrow">Generador de mensajes</p></div>
      <PageHead title="¿Qué quieres lograr?" sub="Personaliza las partes entre {llaves}. Un mensaje, sin insistir." />
      <section className="pad">
        <div className="pills">
          {cats.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => { setCat(c); setK(0) }}>{c}</button>)}
        </div>
        <div className="bubble fade" key={cat + k}>{msg}</div>
        <div className="row-btns">
          <button className="btn ghost" onClick={() => setK(k + 1)}>Otra idea</button>
          <button className="btn primary" onClick={copy}><Icon d={copied ? 'check' : 'copy'} size={18} /> {copied ? 'Copiado' : 'Copiar'}</button>
        </div>
      </section>
    </>
  )
}

function JournalView({ ctx }) {
  const { s, update, pop } = ctx
  const [text, setText] = useState('')
  const entries = s.journal || []
  return (
    <>
      <div className="lesson-top pad-x"><BackBtn onClick={pop} /><p className="eyebrow">Mi diario</p></div>
      <PageHead title="Mi diario del amor" sub="Solo tú puedes verlo. Se guarda en este dispositivo." />
      <section className="pad">
        <textarea className="input area" placeholder="¿Qué descubriste hoy?" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn primary" disabled={!text.trim()} onClick={() => { update({ journal: [{ d: today(), t: text.trim() }, ...entries] }); setText('') }}>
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

/* ---------- Perfil ---------- */
function Profile({ ctx }) {
  const { s, done, update } = ctx
  const sit = SITUATIONS.find((x) => x[0] === s.user.situation)
  const lessons = PROGRAM_IDS.filter((id) => done.has(id)).length
  return (
    <>
      <PageHead eyebrow="Mi perfil" title={s.user.name} sub={sit ? sit[1] : ''} />
      <section className="pad">
        <div className="stats">
          <div><strong>{lessons}/{PROGRAM_IDS.length}</strong><span>Lecciones</span></div>
          <div><strong>{Object.keys(s.challenges || {}).length}</strong><span>Retos</span></div>
          <div><strong>{(s.journal || []).length}</strong><span>Entradas</span></div>
        </div>
        <h3 className="section-title">Mi situación</h3>
        <div className="choices">
          {SITUATIONS.map(([id, t, d]) => (
            <button key={id} className={'choice' + (s.user.situation === id ? ' on' : '')} onClick={() => update({ user: { ...s.user, situation: id } })}>
              <strong>{t}</strong><span>{d}</span>
            </button>
          ))}
        </div>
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
function BackBtn({ onClick, light }) {
  return <button className={'back' + (light ? ' light' : '')} onClick={onClick} aria-label="Volver"><Icon d="back" /></button>
}
