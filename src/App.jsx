import { memo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Hero from './Hero.jsx'
import Listings from './Listings.jsx'
import Detail from './Detail.jsx'
import Featured from './Featured.jsx'
import WhatsApp from './WhatsApp.jsx'
import { ANY, SITE, AREAS, LOTS, filterLots, money } from './data.js'

const rise = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}
const ease = [0.16, 1, 0.3, 1]

const STEPS = [
  ['We shortlist with you', 'Message us your budget and area on WhatsApp. We match you to homes that banks are putting up for auction.'],
  ['We check the property', 'We arrange the site visit and go through title, dues and possession status with you.'],
  ['We prepare your bid', 'We help with KYC, the deposit and registration on the bank’s auction portal, and agree your ceiling.'],
  ['We see it through', 'You place the bid. If you win, we guide you through payment, the sale certificate and handover.'],
]

const FAQ = [
  [`Does ${SITE} run the auctions?`, 'No. The bank or lender runs each auction and sets its terms. We list the properties and help you prepare, bid and complete the purchase.'],
  ['Why are these homes priced below market?', 'A lender is recovering an unpaid loan, so it sets a reserve price meant to attract bidders. Competitive bidding can still push the final price up.'],
  ['Can I get a home loan for an auction property?', 'Often, yes. Ask for approval before the auction, because the payment window after winning is short.'],
  ['What does “as is where is” mean?', 'You buy the property in its present condition, with any known or unknown dues. That is why inspection and legal checks come before bidding.'],
  ['What happens to my deposit if I lose?', 'It is refunded without interest. If you win and don’t pay on time, the lender can keep it.'],
]

// Opening a property only changes App's own state, so the page behind it shouldn't re-render.
const Page = memo(function Page({ onOpen }) {
  const [filters, setFilters] = useState(ANY)
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }))
  const lots = filterLots(LOTS, filters)
  const toListings = () => document.getElementById('auctions').scrollIntoView()

  return (
    <>
      <Hero filters={filters} set={set} count={lots.length} onSearch={toListings} />
      <Listings lots={lots} filters={filters} reset={() => setFilters(ANY)} onOpen={onOpen} />
      <Featured onOpen={onOpen} />

      <section className="wrap" id="areas" aria-labelledby="areas-h">
        <h2 id="areas-h">Pick a neighbourhood</h2>
        <ul className="areas">
          {AREAS.map((area, i) => {
            const here = LOTS.filter((l) => l.area === area)
            return (
              <motion.li key={area} {...rise} transition={{ duration: 0.6, delay: (i % 2) * 0.06, ease }}>
                <button type="button" onClick={() => { setFilters({ ...ANY, area }); toListings() }}>
                  <img src={`/img/${here[0].img}.webp`} alt="" loading="lazy" />
                  <b>{area}</b>
                  <span>{here.length} {here.length === 1 ? 'home' : 'homes'}, from {money(Math.min(...here.map((l) => l.reserve)))}</span>
                </button>
              </motion.li>
            )
          })}
        </ul>
      </section>

      <section className="how" id="how" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h">The bank runs the auction. We help you through it.</h2>
          <ol className="steps">
            {STEPS.map(([title, text], i) => (
              <motion.li key={title} {...rise} transition={{ duration: 0.7, delay: i * 0.1, ease }}>
                <motion.i aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 + i * 0.18, ease }} />
                <h3>{i + 1}. {title}</h3>
                <p>{text}</p>
              </motion.li>
            ))}
          </ol>
          <div className="faq" id="faq">
            <h2>Before you bid</h2>
            <div>
              {FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </div>
      </section>

      <footer id="contact">
        <motion.div className="contact" {...rise} transition={{ duration: 0.8, ease }}>
          <h2>Tell us what you’re looking for</h2>
          <p>Send your budget and preferred area. We’ll talk you through the homes that fit.</p>
          <WhatsApp message={`Hi ${SITE}, I’m looking for a home at auction. My budget and preferred area are: `}>Chat on WhatsApp</WhatsApp>
        </motion.div>
        <div className="foot">
          <a href="#top" className="logo">{SITE}</a>
          <p>Demo site with illustrative listings. Auctions are conducted by the lenders, not by {SITE}.</p>
        </div>
      </footer>

      <WhatsApp className="float" message={`Hi ${SITE}, I have a question about buying at auction.`}>
        <span><b>Chat with us</b>On WhatsApp</span>
      </WhatsApp>
    </>
  )
})

export default function App() {
  const [lot, setLot] = useState(null)
  return (
    <>
      <Page onOpen={setLot} />
      <AnimatePresence>{lot && <Detail key={lot.id} lot={lot} onClose={() => setLot(null)} />}</AnimatePresence>
    </>
  )
}
