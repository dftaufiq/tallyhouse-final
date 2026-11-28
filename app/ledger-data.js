// TallyHouse ledger — every figure on the site is computed from this one file.
// The Okafor family of Portland, Oregon: Maya (nurse, paid twice a month),
// Jonah (school district IT, paid twice a month), kids Ada (9) and Theo (6).
// The budget month on show is November 2026; "today" in the story is Nov 24.

export const FAMILY = {
  name: 'Okafor',
  city: 'Portland, Oregon',
  month: 'November 2026',
  today: '2026-11-24',
  members: 'Maya · Jonah · Ada (9) · Theo (6)',
};

export const PAYDAYS = ['2026-11-02', '2026-11-06', '2026-11-16', '2026-11-20', '2026-11-27', '2026-12-04'];

// One row per envelope: [name, monthly budget, colour key]
export const ENVELOPES = [
  ['Housing', 1850], ['Groceries', 780], ['Utilities', 290], ['Transport', 330],
  ['Kids', 320], ['Dining out', 240], ['Health', 190], ['Fun', 210],
  ['Home & garden', 230], ['Giving', 150], ['Subscriptions', 98], ['Buffer', 160],
];

// [date, description, envelope, amount] — income positive, spending negative.
export const TRANSACTIONS = [
  ['2026-11-02', 'Maya — St Vincent nursing pay', 'Income', 1970.00],
  ['2026-11-02', 'Rent — Hawthorne duplex', 'Housing', -1850.00],
  ['2026-11-03', 'WinCo Foods — big shop', 'Groceries', -186.40],
  ['2026-11-03', 'PGE electric (autopay)', 'Utilities', -118.25],
  ['2026-11-04', 'Shell — fuel, Corolla', 'Transport', -52.10],
  ['2026-11-04', 'Ada — soccer cleats', 'Kids', -64.99],
  ['2026-11-05', 'Xfinity internet', 'Utilities', -79.00],
  ['2026-11-05', 'Chipotle — family night', 'Dining out', -47.60],
  ['2026-11-06', 'Jonah — school district pay', 'Income', 1590.00],
  ['2026-11-06', 'Fred Meyer — groceries', 'Groceries', -142.75],
  ['2026-11-07', 'Portland Water Bureau', 'Utilities', -64.30],
  ['2026-11-07', 'Theo — library fines & books', 'Kids', -18.50],
  ['2026-11-08', 'Home Depot — furnace filter, sealant', 'Home & garden', -58.20],
  ['2026-11-08', 'Streaming bundle (video + music)', 'Subscriptions', -38.00],
  ['2026-11-09', 'Kaiser — prescription refills', 'Health', -42.00],
  ['2026-11-09', 'T-Mobile — two lines', 'Utilities', -92.00],
  ['2026-11-10', 'Safeway — groceries', 'Groceries', -121.30],
  ['2026-11-10', 'TriMet passes — Jonah', 'Transport', -36.00],
  ['2026-11-11', 'Sushi Maki — date night', 'Dining out', -68.40],
  ['2026-11-12', 'State Farm — car insurance', 'Transport', -164.00],
  ['2026-11-12', 'Ada — school lunch account', 'Kids', -55.00],
  ['2026-11-13', 'Maya — weekend shift bonus', 'Income', 360.00],
  ['2026-11-13', 'Costco — pantry restock', 'Groceries', -164.85],
  ['2026-11-14', 'Powell’s Books — family haul', 'Fun', -57.25],
  ['2026-11-14', 'Garden centre — winter greens', 'Home & garden', -44.60],
  ['2026-11-15', 'Cloud storage + photo plan', 'Subscriptions', -14.99],
  ['2026-11-15', 'Mutual aid fund — neighbour', 'Giving', -50.00],
  ['2026-11-16', 'Maya — St Vincent nursing pay', 'Income', 1970.00],
  ['2026-11-16', 'New Seasons — groceries', 'Groceries', -98.60],
  ['2026-11-17', 'Dentist — Theo check-up copay', 'Health', -35.00],
  ['2026-11-17', 'Shell — fuel, Corolla', 'Transport', -48.75],
  ['2026-11-18', 'Gym — family membership', 'Health', -54.00],
  ['2026-11-18', 'Food carts — Saturday lunch', 'Dining out', -39.80],
  ['2026-11-19', 'Target — kids’ winter layers', 'Kids', -88.35],
  ['2026-11-19', 'News apps — two subscriptions', 'Subscriptions', -21.00],
  ['2026-11-20', 'Jonah — school district pay', 'Income', 1590.00],
  ['2026-11-20', 'Trader Joe’s — groceries', 'Groceries', -87.45],
  ['2026-11-21', 'Cinema — family matinee', 'Fun', -46.00],
  ['2026-11-21', 'Hardware — LED bulbs, draft tape', 'Home & garden', -32.85],
  ['2026-11-22', 'Church offering', 'Giving', -60.00],
  ['2026-11-22', 'Pharmacy — vitamins, first aid', 'Health', -28.60],
  ['2026-11-23', 'WinCo Foods — Thanksgiving shop', 'Groceries', -158.20],
  ['2026-11-23', 'Coffee — Stumptown beans', 'Fun', -19.50],
  ['2026-11-24', 'Ada — piano lesson', 'Kids', -45.00],
  ['2026-11-24', 'App store — game add-ons (Theo’s tablet)', 'Subscriptions', -9.99],
];

// [name, due date, amount, paid?, autopay?]
export const BILLS = [
  ['Rent — Hawthorne duplex', '2026-11-01', 1850.00, true, false],
  ['PGE electric', '2026-11-03', 118.25, true, true],
  ['Xfinity internet', '2026-11-05', 79.00, true, true],
  ['Portland Water Bureau', '2026-11-07', 64.30, true, true],
  ['T-Mobile — two lines', '2026-11-09', 92.00, true, true],
  ['State Farm — car insurance', '2026-11-12', 164.00, true, true],
  ['Streaming bundle', '2026-11-08', 38.00, true, true],
  ['Gym — family membership', '2026-11-18', 54.00, true, true],
  ['Car payment — Corolla', '2026-11-26', 386.00, false, true],
  ['Gas — NW Natural', '2026-11-27', 71.40, false, true],
  ['Life insurance — Maya', '2026-11-28', 46.00, false, true],
  ['Credit card — minimum', '2026-11-29', 85.00, false, false],
  ['Ada — piano lessons (Dec)', '2026-12-01', 180.00, false, false],
  ['Property tax escrow top-up', '2026-12-03', 210.00, false, false],
];

// [name, saved, target, monthly contribution, target date]
export const GOALS = [
  ['Emergency fund', 12400, 18000, 500, 'Oct 2027'],
  ['House deposit — SE Portland', 21750, 60000, 900, 'Jun 2029'],
  ['Corolla replacement', 3150, 9000, 250, 'Mar 2028'],
  ['Family trip — Bend, summer', 1480, 2600, 180, 'Jul 2027'],
  ['Christmas 2026', 720, 900, 90, 'Dec 2026'],
  ['Maya — certification course', 540, 1200, 110, 'Apr 2027'],
];

// [account, balance] — assets positive, debts negative.
export const ACCOUNTS = [
  ['Joint checking — OnPoint', 3210.55],
  ['High-yield savings — Marcus', 28640.00],
  ['Maya 403(b)', 41280.00],
  ['Jonah pension (PERS, est.)', 33950.00],
  ['Kids’ 529 plans', 6840.00],
  ['Corolla loan', -8940.00],
  ['Credit card', -1245.30],
];

// [leak, evidence, cost per year, fix]
export const LEAKS = [
  ['Forgotten news apps', 'Two news subscriptions nobody opened in 61 days', 252, 'Cancel both; library card covers the same papers'],
  ['Tablet game add-ons', 'Theo’s tablet bought add-ons 3 months running', 120, 'Turn off in-app purchases; weekly allowance instead'],
  ['Streaming overlap', 'Music is bundled twice — bundle + phone plan perk', 156, 'Drop the standalone music plan'],
  ['Gym off-peak waste', 'Family plan used 3× in November, all off-peak', 216, 'Switch to off-peak plan in January'],
  ['Standby power draw', 'Meter shows 9% overnight load: TV, console, chargers', 132, 'Smart strip on the media corner'],
];

// Eleven finished months: [month, income, spent]
export const HISTORY = [
  ['Jan', 7120, 5210], ['Feb', 7120, 4985], ['Mar', 7480, 5340], ['Apr', 7120, 4760],
  ['May', 7480, 5515], ['Jun', 7120, 5030], ['Jul', 7480, 5680], ['Aug', 7120, 4890],
  ['Sep', 7480, 5175], ['Oct', 7480, 5042], ['Nov (so far)', 7480, 0],
];

// Held-out forecast check: October was forecast at the end of September from
// the Aug+Sep average spend, then compared with what October actually cost.
export const FORECAST_CHECK = {
  month: 'October 2026',
  method: 'Forecast made Sep 30 = mean of August and September spending, no October data used',
  forecast: 5032.50,
  actual: 5042.00,
};
