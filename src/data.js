// Mock data. Money is in lakh rupees. Dates are relative to page load so the demo never goes stale.
export const SITE = import.meta.env?.VITE_SITE_NAME || 'Auction Nest'
const HOUR = 3600e3
const loaded = Date.now()

const inDays = (days, hour) => {
  const d = new Date(loaded + days * 24 * HOUR)
  d.setHours(hour, 0, 0, 0)
  return d.getTime()
}

export const AREAS = ['Mylapore', 'Besant Nagar', 'Adyar', 'Thiruvanmiyur', 'ECR', 'OMR', 'Velachery', 'Anna Nagar']
export const TYPES = ['Apartment', 'Villa', 'House', 'Plot']
export const BUDGETS = {
  'Under ₹50 lakh': [0, 50],
  '₹50 lakh–1 crore': [50, 100],
  '₹1–2 crore': [100, 200],
  'Over ₹2 crore': [200, Infinity],
}
export const ANY = { area: 'All of Chennai', type: 'Any type', beds: 'Any BHK', budget: 'Any reserve', soon: false }

// Mock particulars per lot. Apartments carry a UDS; everything else carries its land area.
const MORE = {
  'AN-101': { land: 5400, facing: 'East', age: 6, parking: '3 covered', approval: 'CMDA', lender: 'Nationalised bank', dues: 'None reported', step: 2, near: [['Beach', '400 m'], ['ECR main road', '250 m'], ['Nearest school', '1.8 km']] },
  'AN-102': { carpet: 815, uds: 430, floor: '4th of 5', facing: 'North', age: 8, parking: '1 covered', approval: 'CMDA', lender: 'Housing finance company', dues: 'Maintenance, ₹42,000', step: 0.25, near: [['OMR main road', '600 m'], ['Tech park', '1.2 km'], ['Nearest hospital', '2.4 km']] },
  'AN-103': { land: 2400, facing: 'North', age: 18, parking: '2 open', approval: 'CMDA', lender: 'Nationalised bank', dues: 'Property tax, ₹68,000', step: 2, near: [['Beach', '700 m'], ['Bus terminus', '900 m'], ['Nearest school', '500 m']] },
  'AN-104': { carpet: 720, uds: 465, floor: '3rd of 3', facing: 'East', age: 14, parking: '1 covered', approval: 'CMDA', lender: 'Private bank', dues: 'None reported', step: 0.5, near: [['Temple tank', '300 m'], ['Railway station', '850 m'], ['Nearest hospital', '1.1 km']] },
  'AN-105': { carpet: 1260, uds: 780, floor: 'Ground of 4', facing: 'West', age: 9, parking: '2 covered', approval: 'CMDA', lender: 'Nationalised bank', dues: 'Maintenance, ₹1.1 lakh', step: 1, near: [['Adyar signal', '800 m'], ['Nearest school', '650 m'], ['Nearest hospital', '1.3 km']] },
  'AN-106': { land: 4800, facing: 'South', age: 4, parking: '2 covered', approval: 'DTCP', lender: 'Private bank', dues: 'None reported', step: 2, near: [['Beach', '650 m'], ['ECR main road', '400 m'], ['Nearest hospital', '3.2 km']] },
  'AN-107': { carpet: 765, uds: 390, floor: '5th of 7', facing: 'North', age: 7, parking: '1 covered', approval: 'CMDA', lender: 'Housing finance company', dues: 'Maintenance, ₹36,000', step: 0.25, near: [['Railway station', '1.4 km'], ['Shopping mall', '1.9 km'], ['Nearest school', '700 m']] },
  'AN-108': { land: 1950, facing: 'East', age: 11, parking: '1 covered, 1 open', approval: 'CMDA', lender: 'Nationalised bank', dues: 'Property tax, ₹24,000', step: 1, near: [['Beach', '1.1 km'], ['Railway station', '900 m'], ['Nearest school', '600 m']] },
  'AN-109': { land: 2400, facing: 'East', road: '30 ft', approval: 'DTCP', lender: 'Nationalised bank', dues: 'None reported', step: 0.5, near: [['OMR main road', '1.6 km'], ['Bus stop', '700 m'], ['Nearest school', '2.1 km']] },
  'AN-110': { carpet: 545, uds: 310, floor: '2nd of 4', facing: 'South', age: 16, parking: '1 open', approval: 'CMDA', lender: 'Private bank', dues: 'Maintenance, ₹18,000', step: 0.25, near: [['Metro station', '650 m'], ['Park', '400 m'], ['Nearest hospital', '1.5 km']] },
  'AN-111': { land: 3600, facing: 'West', age: 5, parking: '2 covered', approval: 'DTCP', lender: 'Housing finance company', dues: 'None reported', step: 1, near: [['Beach', '1.2 km'], ['ECR main road', '550 m'], ['Nearest school', '1.4 km']] },
  'AN-112': { carpet: 1130, uds: 690, floor: '1st of 4', facing: 'North', age: 12, parking: '1 covered', approval: 'CMDA', lender: 'Nationalised bank', dues: 'None reported', step: 1, near: [['Metro station', '900 m'], ['Nearest school', '450 m'], ['Nearest hospital', '1.2 km']] },
}

export const LOTS = [
  { id: 'AN-101', title: 'Pool villa off the coast road', area: 'ECR', type: 'Villa', beds: 4, sqft: 4200, reserve: 385, market: 520, possession: 'Physical', at: inDays(6, 11), img: 'ecr-villa' },
  { id: 'AN-102', title: 'Corner flat near the tech parks', area: 'OMR', type: 'Apartment', beds: 2, sqft: 1080, reserve: 46, market: 62, possession: 'Physical', at: inDays(4, 14), img: 'omr-corner' },
  { id: 'AN-103', title: 'Balcony house with garden', area: 'Besant Nagar', type: 'House', beds: 4, sqft: 3100, reserve: 410, market: 545, possession: 'Symbolic', at: inDays(7, 11), img: 'besant-house' },
  { id: 'AN-104', title: 'Third-floor flat by the tank', area: 'Mylapore', type: 'Apartment', beds: 2, sqft: 940, reserve: 78, market: 104, possession: 'Physical', at: inDays(5, 11), img: 'mylapore-flat' },
  { id: 'AN-105', title: 'Open-plan garden flat', area: 'Adyar', type: 'Apartment', beds: 3, sqft: 1650, reserve: 148, market: 192, possession: 'Physical', at: inDays(8, 14), img: 'adyar-flat' },
  { id: 'AN-106', title: 'White terrace villa', area: 'ECR', type: 'Villa', beds: 4, sqft: 3800, reserve: 290, market: 405, possession: 'Physical', at: inDays(10, 11), img: 'ecr-white' },
  { id: 'AN-107', title: 'Mid-rise flat near the lake', area: 'Velachery', type: 'Apartment', beds: 2, sqft: 1010, reserve: 49, market: 68, possession: 'Symbolic', at: inDays(9, 12), img: 'velachery-block' },
  { id: 'AN-108', title: 'Two-storey house, timber front', area: 'Thiruvanmiyur', type: 'House', beds: 3, sqft: 2400, reserve: 235, market: 310, possession: 'Physical', at: inDays(11, 11), img: 'thiru-house' },
  { id: 'AN-109', title: 'Residential plot, 2,400 sq ft', area: 'OMR', type: 'Plot', beds: 0, sqft: 2400, reserve: 58, market: 84, possession: 'Physical', at: inDays(12, 15), img: 'omr-plot' },
  { id: 'AN-110', title: 'Sunlit flat on a quiet avenue', area: 'Anna Nagar', type: 'Apartment', beds: 1, sqft: 720, reserve: 44, market: 59, possession: 'Physical', at: inDays(14, 11), img: 'annanagar-flat' },
  { id: 'AN-111', title: 'Courtyard villa under the trees', area: 'ECR', type: 'Villa', beds: 3, sqft: 2950, reserve: 198, market: 276, possession: 'Symbolic', at: inDays(17, 12), img: 'injambakkam' },
  { id: 'AN-112', title: 'Family flat with twin balconies', area: 'Anna Nagar', type: 'Apartment', beds: 3, sqft: 1480, reserve: 126, market: 165, possession: 'Physical', at: inDays(20, 11), img: 'annanagar-block' },
].map((l) => {
  const due = l.at - 48 * HOUR // deposit deadline, two days before the bank's auction
  return { ...l, ...MORE[l.id], due, visit: due - 48 * HOUR, soon: due - loaded < 96 * HOUR }
})

export const filterLots = (lots, f) => {
  const [min, max] = BUDGETS[f.budget] ?? [0, Infinity]
  const beds = parseInt(f.beds) || 0
  return lots.filter(
    (l) =>
      (!f.soon || l.soon) &&
      (f.area === ANY.area || l.area === f.area) &&
      (f.type === ANY.type || l.type === f.type) &&
      (!beds || (beds === 4 ? l.beds >= 4 : l.beds === beds)) &&
      l.reserve >= min &&
      l.reserve < max,
  )
}

export const SORTS = {
  'Auction date': (a, b) => a.at - b.at,
  'Lowest reserve': (a, b) => a.reserve - b.reserve,
  'Furthest below market': (a, b) => below(b) - below(a),
}

export const below = (l) => Math.round((1 - l.reserve / l.market) * 100)
export const deposit = (l) => l.reserve / 10 // earnest money: 10% of reserve
export const money = (lakh) =>
  lakh >= 100 ? `₹${+(lakh / 100).toFixed(2)} crore` : `₹${+lakh.toFixed(2)} lakh`
export const sqft = (n) => `${n.toLocaleString('en-IN')} sq ft`
export const landArea = (n) => `${sqft(n)} (${+(n / 2400).toFixed(2)} ${n === 2400 ? 'ground' : 'grounds'})` // 1 ground = 2,400 sq ft
export const ask = (l) => `Hi ${SITE}, I’m interested in ${l.title}, ${l.area} (${l.id}). Can you help me with this auction?`
export const countdown = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(s / 86400)
  const pad = (n) => String(n).padStart(2, '0')
  const [h, m, sec] = [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
  return d ? `${d}d ${pad(h)}h ${pad(m)}m` : `${pad(h)}:${pad(m)}:${pad(sec)}`
}
export const day = (t) => new Date(t).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
export const time = (t) => new Date(t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
