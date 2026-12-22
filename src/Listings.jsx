import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ANY, SORTS, below, countdown, day, money } from './data.js'

export function Countdown({ to }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return <time dateTime={new Date(to).toISOString()}>{countdown(to - now)}</time>
}

export const facts = (l) => [l.area, l.beds ? `${l.beds} BHK` : l.type, `${l.sqft.toLocaleString('en-IN')} sq ft`].join(', ')

function Card({ lot, onOpen, i }) {
  return (
    <motion.li layout className="card"
      initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: [0.16, 1, 0.3, 1], layout: { duration: 0.45, delay: 0 } }}>
      <div className="card-photo">
        <img src={`/img/${lot.img}.jpg`} alt="" loading="lazy" width="1200" height="900" />
        <span className={`when ${lot.soon ? 'is-soon' : ''}`}>
          {lot.soon ? <>Deposit closes in <Countdown to={lot.due} /></> : <>Auction {day(lot.at)}</>}
        </span>
      </div>
      <h3><button type="button" onClick={() => onOpen(lot)}>{lot.title}</button></h3>
      <p className="muted">{facts(lot)}</p>
      <div className="price">
        <div><span>Reserve price</span><strong>{money(lot.reserve)}</strong></div>
        <em>{below(lot)}% below market</em>
      </div>
    </motion.li>
  )
}

export default function Listings({ lots, filters, reset, onOpen }) {
  const [sort, setSort] = useState('Auction date')
  const filtered = Object.keys(ANY).some((k) => filters[k] !== ANY[k])
  const shown = [...lots].sort(SORTS[sort])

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
      <ul className="grid">
        <AnimatePresence mode="popLayout">
          {shown.map((l, i) => <Card key={l.id} lot={l} i={i} onOpen={onOpen} />)}
        </AnimatePresence>
      </ul>
      {!lots.length && (
        <div className="empty">
          <h3>No homes match this search</h3>
          <p className="muted">Try a wider reserve price or another neighbourhood.</p>
          <button type="button" className="btn" onClick={reset}>Show all homes</button>
        </div>
      )}
    </section>
  )
}
