import assert from 'node:assert/strict'
import { ANY, BUDGETS, LOTS, countdown, filterLots, landArea, money } from './data.js'

const ids = (f) => filterLots(LOTS, { ...ANY, ...f }).map((l) => l.id)
assert.equal(ids({}).length, LOTS.length)
assert.ok(ids({ soon: true }).includes('AN-102'))
assert.ok(!ids({ soon: true }).includes('AN-112'))
assert.ok(LOTS.every((l) => Date.now() < l.visit + 864e5 && l.visit < l.due && l.due < l.at))
assert.deepEqual(ids({ area: 'ECR', beds: '4+ BHK' }), ['AN-101', 'AN-106'])
assert.deepEqual(ids({ type: 'Plot', beds: '2 BHK' }), [])
// every lot falls in exactly one budget band
assert.equal(Object.keys(BUDGETS).flatMap((budget) => ids({ budget })).length, LOTS.length)
assert.equal(money(385), '₹3.85 crore')
assert.equal(money(4.6), '₹4.6 lakh')
assert.equal(countdown(3661e3), '01:01:01')
assert.equal(countdown(90061e3), '1d 01h 01m')
assert.equal(countdown(-5), '00:00:00')
for (const l of LOTS) {
  assert.ok(l.type === 'Apartment' ? l.uds < l.carpet && l.carpet < l.sqft && !l.land : l.land && !l.uds, l.id)
  assert.ok(l.lender && l.step && l.near.length, l.id)
}
assert.equal(landArea(5400), '5,400 sq ft (2.25 grounds)')
console.log('ok')
