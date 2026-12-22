import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { LOTS, ask, day, deposit, money, time } from './data.js'
import WhatsApp from './WhatsApp.jsx'
import { Countdown } from './Listings.jsx'

const lot = LOTS[0]
const PLAN = [
  [day(lot.visit), 'Site visit', 'We walk through the property with you.'],
  [day(lot.due), 'Deposit due', `${money(deposit(lot))} goes to the bank. We help with the forms.`],
  [`${day(lot.at)}, ${time(lot.at)}`, 'The bank’s auction', 'You bid on the bank’s portal, with us on call.'],
]

export default function Featured({ onOpen }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const line = useTransform(scrollYProgress, [0.25, 0.6], [0, 1])

  return (
    <section className="featured" id="featured" ref={ref} aria-labelledby="featured-h">
      <div className="featured-photo">
        <motion.img src={`/img/${lot.img}.webp`} alt="Pool and terraces of the villa" style={{ y, scale: 1.18 }} loading="lazy" />
      </div>
      <div className="featured-panel">
        <h2 id="featured-h">{lot.title}</h2>
        <p className="featured-meta">{lot.area}, {lot.beds} BHK, {lot.sqft.toLocaleString('en-IN')} sq ft. Reserve {money(lot.reserve)}.</p>
        <div className="closing">
          <span>Time left to pay the deposit</span>
          <strong><Countdown to={lot.due} /></strong>
        </div>
        <ol className="plan">
          <motion.i aria-hidden="true" style={{ scaleY: line }} />
          {PLAN.map(([when, title, text], i) => (
            <motion.li key={title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}>
              <h3>{title}</h3><time>{when}</time><p>{text}</p>
            </motion.li>
          ))}
        </ol>
        <div className="actions">
          <WhatsApp message={ask(lot)}>Ask about this home</WhatsApp>
          <button type="button" className="btn ghost" onClick={() => onOpen(lot)}>View property</button>
        </div>
      </div>
    </section>
  )
}
