import { useLayoutEffect, useRef } from 'react'
import { motion } from 'motion/react'
import WhatsApp from './WhatsApp.jsx'
import { Countdown, facts } from './Listings.jsx'
import { ask, below, day, deposit, landArea, money, sqft, time } from './data.js'

const ease = [0.16, 1, 0.3, 1]

const Rows = ({ rows }) => (
  <dl>
    {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
  </dl>
)

export default function Detail({ lot, onClose }) {
  const ref = useRef(null)
  // Closing before the node leaves the page hands focus back to the card that opened it.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  const plot = lot.type === 'Plot'
  const sections = [
    ['The property', <>
      <Rows rows={[
        ['Built-up area', !plot && sqft(lot.sqft)],
        ['Carpet area', lot.carpet && sqft(lot.carpet)],
        ['UDS (undivided share)', lot.uds && sqft(lot.uds)],
        ['Land area', lot.land && landArea(lot.land)],
        ['Floor', lot.floor],
        ['Facing', lot.facing],
        ['Age of building', lot.age && `${lot.age} years`],
        ['Parking', lot.parking],
        ['Road width', lot.road],
        ['Approval', lot.approval],
      ]} />
      {lot.uds && <p className="hint">UDS is the share of the land registered in your name. Banks look at it for loans, and it sets your stake if the building is ever redeveloped.</p>}
    </>],
    ['Payments at reserve price', <>
      <Rows rows={[
        ['Earnest money deposit (10%)', money(deposit(lot))],
        ['On winning (25%, less deposit)', money(lot.reserve * 0.25 - deposit(lot))],
        ['Balance, within 15 days (75%)', money(lot.reserve * 0.75)],
        ['Minimum bid increase', money(lot.step)],
        ['Reserve price per sq ft', `₹${Math.round((lot.reserve * 1e5) / lot.sqft).toLocaleString('en-IN')}`],
      ]} />
      <p className="hint">Stamp duty, registration and any pending dues are extra.</p>
    </>],
    ['Legal and possession', <>
      <Rows rows={[
        ['Seller', lot.lender],
        ['Sale under', 'SARFAESI Act, 2002'],
        ['Possession', lot.possession],
        ['Known dues', lot.dues],
        ['Sale terms', 'As is where is'],
      ]} />
      <p className="hint">
        {lot.possession === 'Symbolic'
          ? 'Symbolic possession means someone may still be living here. Handover can take longer, and we explain what that involves before you bid.'
          : 'Physical possession means the bank already holds the keys, so handover follows full payment.'}
      </p>
    </>],
    ['Nearby', <Rows rows={lot.near} />],
  ]

  return (
    <dialog ref={ref} className="drawer" aria-labelledby="detail-h" onCancel={(e) => { e.preventDefault(); onClose() }} onClose={onClose}>
      <motion.div className="drawer-shade" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
      <motion.div className="drawer-panel" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%', transition: { duration: 0.35, ease: [0.5, 0, 0.8, 0.3] } }} transition={{ duration: 0.65, ease }}>
        <div className="drawer-head">
          <span>Lot {lot.id}</span>
          <button type="button" className="close" aria-label="Close" onClick={onClose}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </div>
        <div className="drawer-scroll" tabIndex={-1}>
          <div className="drawer-photo">
            <motion.img src={`/img/${lot.img}.jpg`} alt="" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease }} />
          </div>
          <div className="drawer-body">
            <h2 id="detail-h">{lot.title}</h2>
            <p className="muted">{facts(lot)}</p>
            <div className="drawer-price">
              <div><span>Reserve price</span><strong>{money(lot.reserve)}</strong></div>
              <div><span>Estimated market value</span><b>{money(lot.market)}</b><em>{below(lot)}% below market</em></div>
            </div>
            <ol className="dates">
              <li><span>Site visit</span><b>{day(lot.visit)}</b></li>
              <li className="next"><span>Deposit due</span><b>{day(lot.due)}</b><small>in <Countdown to={lot.due} /></small></li>
              <li><span>Bank’s auction</span><b>{day(lot.at)}</b><small>{time(lot.at)}</small></li>
            </ol>
            {sections.map(([title, body], i) => (
              <motion.section key={title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 + i * 0.08, ease }}>
                <h3>{title}</h3>
                {body}
              </motion.section>
            ))}
          </div>
        </div>
        <div className="drawer-cta"><WhatsApp message={ask(lot)}>Ask about this home</WhatsApp></div>
      </motion.div>
    </dialog>
  )
}
