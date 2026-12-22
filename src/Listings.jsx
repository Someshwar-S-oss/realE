import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ANY, LOTS, SORTS, below, countdown, day, money, sqft } from './data.js'

const ease = [0.16, 1, 0.3, 1]

export function Countdown({ to }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return <time dateTime={new Date(to).toISOString()}>{countdown(to - now)}</time>
}

export const facts = (l) => [l.area, l.beds ? `${l.beds} BHK` : l.type, sqft(l.sqft)].join(', ')

const part = (t, options) => new Date(t).toLocaleDateString('en-IN', options)

function Row({ lot, active, onActive, onOpen }) {
  return (
    <motion.li layout="position" className={`row ${active ? 'active' : ''}`}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, layout: { duration: 0.45, ease } }}
      // a thin line across mid-screen: whichever row is on it owns the photo
      onViewportEnter={onActive} viewport={{ margin: '-50% 0px -49% 0px' }}
      // scrolling under a resting mouse also fires this, with no movement, so ignore that
      onPointerMove={(e) => (e.movementX || e.movementY) && onActive()} onFocus={onActive}>
      <img className="row-photo" src={`/img/${lot.img}.webp`} alt="" loading="lazy" width="1200" height="900" />
      <time className="date" dateTime={new Date(lot.at).toISOString()}>
        <b>{part(lot.at, { day: 'numeric' })}</b>
        <span>{part(lot.at, { month: 'short' })}, {part(lot.at, { weekday: 'short' })}</span>
      </time>
      <div className="row-main">
        <h3><button type="button" onClick={() => onOpen(lot)}>{lot.title}</button></h3>
        <p className="muted">{facts(lot)}</p>
        {lot.soon && <p className="soon">Deposit closes in <Countdown to={lot.due} /></p>}
      </div>
      <div className="row-price">
        <strong>{money(lot.reserve)}</strong>
        <em>{below(lot)}% below market</em>
      </div>
    </motion.li>
  )
}

// The pinned photo. Each new home wipes up over the last one.
function Stage({ lot, onOpen }) {
  const ref = useRef(null)
  const near = useInView(ref, { once: true, margin: '600px' })
  useEffect(() => {
    if (near) LOTS.forEach((l) => { new Image().src = `/img/${l.img}.webp` })
  }, [near])

  return (
    <div className="stage" ref={ref} onClick={() => onOpen(lot)}>
      <AnimatePresence initial={false}>
        <motion.div key={lot.id} className="stage-photo"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ opacity: 0.99 }} transition={{ duration: 0.75, ease }}>
          <motion.img src={`/img/${lot.img}.webp`} alt="" loading="lazy" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.1, ease }} />
        </motion.div>
      </AnimatePresence>
      <p className="stage-note">Auction {day(lot.at)}</p>
    </div>
  )
}

export default function Listings({ lots, filters, reset, onOpen }) {
  const [sort, setSort] = useState('Auction date')
  const [activeId, setActiveId] = useState(null)
  const filtered = Object.keys(ANY).some((k) => filters[k] !== ANY[k])
  const shown = [...lots].sort(SORTS[sort])
  const active = shown.find((l) => l.id === activeId) ?? shown[0]

  return (
    <section className="wrap" id="auctions" aria-labelledby="auctions-h">
      <div className="section-head">
        <div>
          <h2 id="auctions-h">{filters.soon ? 'Deposits closing soon' : 'Homes going to auction'}</h2>
          <p className="muted" aria-live="polite">
            {lots.length} {lots.length === 1 ? 'home' : 'homes'} {filters.area === ANY.area ? 'across Chennai' : `in ${filters.area}`}
            {filtered && <button type="button" className="link" onClick={reset}>Clear filters</button>}
          </p>
        </div>
        <label className="sort">Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.keys(SORTS).map((s) => <option key={s}>{s}</option>)}
          </select>
          <svg className="chevron" aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M2 4.5l5 5 5-5" /></svg>
        </label>
      </div>
      {active ? (
        <div className="calendar">
          <ul>
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((l) => <Row key={l.id} lot={l} active={l === active} onActive={() => setActiveId(l.id)} onOpen={onOpen} />)}
            </AnimatePresence>
          </ul>
          <Stage lot={active} onOpen={onOpen} />
        </div>
      ) : (
        <div className="empty">
          <h3>No homes match this search</h3>
          <p className="muted">Try a wider reserve price or another neighbourhood.</p>
          <button type="button" className="btn" onClick={reset}>Show all homes</button>
        </div>
      )}
    </section>
  )
}
