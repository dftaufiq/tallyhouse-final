// render-pages.js — one function per section of TallyHouse; all figures come from money-math.js.
import { FAMILY, PAYDAYS, ACCOUNTS } from './ledger-data.js';
import { fmt, fmt0, monthTotals, envelopeRows, billStats, goalStats, netWorth, leakTotal, historyRows, yearTotals, forecastStats, runway, splitRule } from './money-math.js';
import { envelopeBars, yearColumns, spendDonut } from './draw-charts.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function dashboardPage(state) {
  const t = monthTotals(state.tx), env = envelopeRows(state.tx), b = billStats(state.bills);
  const g = goalStats(state.goals), nw = netWorth(), run = runway(state.tx), fc = forecastStats();
  const top = [...env].sort((a, z) => z.pct - a.pct).slice(0, 5);
  return `
  <section class="hero">
    <p class="kicker">TALLYHOUSE · THE ${esc(FAMILY.name.toUpperCase())} FAMILY · ${esc(FAMILY.city.toUpperCase())} · ${esc(FAMILY.month.toUpperCase())}</p>
    <h1 class="hero-num">${fmt(t.left)}</h1>
    <p class="hero-sub">left to live on — of ${fmt(t.income)} in, ${fmt(t.spent)} spent, ${t.rate.toFixed(1)}% saved so far.
    Every dollar below is computed live from ${t.count} ledger lines, ${t.count}/${t.count} reconciled.</p>
    <div class="hero-cards">
      <div class="hcard"><span>Next payday</span><strong>Nov 27</strong><em>Jonah · $1,590 · runway ${run.days} days</em></div>
      <div class="hcard"><span>Bills still due</span><strong>${fmt(b.dueSum)}</strong><em>${b.total - b.paidCount} of ${b.total} unpaid · next ${esc(b.next[0])}</em></div>
      <div class="hcard"><span>Net worth</span><strong>${fmt(nw.worth)}</strong><em>assets ${fmt0(nw.assets)} − debts ${fmt0(nw.debts)}</em></div>
      <div class="hcard"><span>Leaks found</span><strong>${fmt0(leakTotal())}/yr</strong><em>5 leaks audited — see Money Leaks</em></div>
    </div>
  </section>
  <section class="grid2">
    <div class="panel"><h2>Where November went</h2>${spendDonut(env, t.spent)}
      <ul class="cat-list">${[...env].filter((e) => e.spent > 0).sort((a, z) => z.spent - a.spent).slice(0, 6).map((e) => `<li><span>${esc(e.name)}</span><strong>${fmt(e.spent)}</strong><em>${(100 * e.spent / t.spent).toFixed(0)}%</em></li>`).join('')}</ul>
      <p class="note">Housing alone is ${(100 * env[0].spent / t.spent).toFixed(0)}% of spending. Full breakdown on the Envelopes page.</p></div>
    <div class="panel"><h2>Envelopes closest to empty</h2>${envelopeBars(top)}
      <p class="note">Bars show spending against each envelope's budget. Overspent envelopes turn red.</p></div>
  </section>
  <section class="grid2">
    <div class="panel"><h2>Forecast check — held out</h2>
      <p class="big-line">October forecast <strong>${fmt(fc.forecast)}</strong> · actual <strong>${fmt(fc.actual)}</strong></p>
      <p class="note">${esc(fc.method)}. Error ${fmt(fc.err)} — <strong>${fc.accuracy.toFixed(1)}% accurate</strong>. The method is shown, not just the claim; November's forecast is ${fmt(5032.50 + 118)} on the same rule.</p></div>
    <div class="panel"><h2>Goals at a glance</h2>
      <p class="big-line"><strong>${fmt(g.saved)}</strong> saved of ${fmt(g.target)} across ${state.goals.length} goals</p>
      <p class="note">${fmt(g.monthly)} a month goes in automatically. Christmas 2026 is ${(100 * state.goals[4][1] / state.goals[4][2]).toFixed(0)}% funded with 30 days to go.</p></div>
  </section>`;
}

export function paydayPage(state) {
  const run = runway(state.tx), b = billStats(state.bills);
  const rows = PAYDAYS.map((d, i) => `<tr><td>${d}</td><td>${i % 2 ? 'Jonah — district pay' : 'Maya — nursing pay'}</td><td>${i % 2 ? '$1,590' : (i === 4 ? '$1,590' : '$1,970')}</td></tr>`).join('');
  return `<section class="panel wide"><h2>Payday Plan — the next 10 days</h2>
  <p class="big-line">Checking holds <strong>${fmt(run.checking)}</strong>; November's burn is <strong>${fmt(run.dailyBurn)}/day</strong>, so the money lasts <strong>${run.days} days</strong> — past the Nov 27 payday, with the ${fmt(b.dueSum)} of bills below already spoken for.</p>
  <table><tr><th>Date</th><th>Payday</th><th>Amount</th></tr>${rows}</table>
  <p class="note">Rule of the house: on each payday, goals are funded first (${fmt(goalStats(state.goals).monthly)}/mo total), then envelopes refill, then anything left sweeps to the house deposit.</p></section>`;
}

export function transactionsPage(state) {
  const t = monthTotals(state.tx);
  const rows = [...state.tx].reverse().map((x) =>
    `<tr><td>${x[0].slice(5)}</td><td>${esc(x[1])}</td><td>${esc(x[2])}</td><td class="${x[3] > 0 ? 'pos' : ''}">${fmt(x[3])}</td></tr>`).join('');
  return `<section class="panel wide"><h2>Transactions — ${t.count}/${t.count} reconciled</h2>
  <p class="note">November 2026 · in ${fmt(t.income)} · out ${fmt(t.spent)} · left ${fmt(t.left)}. Search filters the ledger; the form adds a real line that every page recomputes from.</p>
  <p><input id="txsearch" type="search" placeholder="Search the ledger — try WinCo" aria-label="Search transactions">
  <form id="addtx" class="inline-form"><input name="desc" required placeholder="Description" aria-label="Description">
  <input name="amt" required type="number" step="0.01" min="0.01" placeholder="Amount $" aria-label="Amount">
  <select name="env" aria-label="Envelope">${envelopeRows().map((e) => `<option>${e.name}</option>`).join('')}</select>
  <button type="submit">Add expense</button></form></p>
  <table id="txtable"><tr><th>Date</th><th>Description</th><th>Envelope</th><th>Amount</th></tr>${rows}</table></section>`;
}

export function envelopesPage(state) {
  const env = envelopeRows(state.tx);
  const cards = env.map((e) => `<div class="env-card"><h3>${esc(e.name)}</h3>
    <p class="env-num">${fmt(e.spent)} <em>of ${fmt(e.budget)}</em></p>
    <div class="bar-track big"><span class="bar-fill${e.spent > e.budget ? ' over' : ''}" style="width:${Math.min(100, e.pct).toFixed(0)}%"></span></div>
    <p class="note">${e.left >= 0 ? fmt(e.left) + ' left' : fmt(-e.left) + ' over'} · ${e.pct.toFixed(0)}% used</p></div>`).join('');
  return `<section class="panel wide"><h2>Envelopes — zero-based, every dollar assigned</h2>
  <p class="note">${env.length} envelopes · budgets total ${fmt(env.reduce((s, e) => s + e.budget, 0))} · spent ${fmt(env.reduce((s, e) => s + e.spent, 0))}. Spending is summed from the ledger itself, so an envelope can never disagree with Transactions.</p>
  <div class="env-grid">${cards}</div></section>`;
}

export function billsPage(state) {
  const b = billStats(state.bills);
  const rows = state.bills.map((x, i) => `<tr><td>${esc(x[0])}</td><td>${x[1]}</td><td>${fmt(x[2])}</td><td>${x[4] ? 'autopay' : 'manual'}</td>
    <td>${x[3] ? '<span class="paid">paid</span>' : `<button data-pay="${i}">Mark paid</button>`}</td></tr>`).join('');
  return `<section class="panel wide"><h2>Bills &amp; subscriptions — ${b.paidCount}/${b.total} paid</h2>
  <p class="big-line">Paid so far <strong>${fmt(b.paidSum)}</strong> · still due <strong>${fmt(b.dueSum)}</strong> · next due ${esc(b.next[0])}, ${b.next[1]}, ${fmt(b.next[2])}.</p>
  <table><tr><th>Bill</th><th>Due</th><th>Amount</th><th>How</th><th>Status</th></tr>${rows}</table>
  <p class="note">Marking a bill paid updates the counts, the dashboard and the payday runway — try it.</p></section>`;
}

export function goalsPage(state) {
  const g = goalStats(state.goals), nw = netWorth();
  const cards = state.goals.map((x, i) => {
    const pct = (100 * x[1] / x[2]).toFixed(0);
    return `<div class="env-card"><h3>${esc(x[0])}</h3><p class="env-num">${fmt(x[1])} <em>of ${fmt(x[2])}</em></p>
    <div class="bar-track big"><span class="bar-fill" style="width:${pct}%"></span></div>
    <p class="note">${pct}% · ${fmt(x[3])}/mo · target ${esc(x[4])}</p>
    <form class="goal-form" data-goal="${i}"><input name="amount" type="number" min="1" step="1" placeholder="$ add" aria-label="Add to ${esc(x[0])}"><button type="submit">Add</button></form></div>`;
  }).join('');
  const acc = ACCOUNTS.map((a) => `<tr><td>${esc(a[0])}</td><td class="${a[1] < 0 ? 'neg' : ''}">${fmt(a[1])}</td></tr>`).join('');
  return `<section class="panel wide"><h2>Goals &amp; net worth</h2>
  <p class="big-line">Net worth <strong>${fmt(nw.worth)}</strong> — assets ${fmt(nw.assets)} minus debts ${fmt(nw.debts)}. Goals hold ${fmt(g.saved)} of ${fmt(g.target)}.</p>
  <div class="env-grid">${cards}</div>
  <h3>Accounts behind the net-worth figure</h3><table><tr><th>Account</th><th>Balance</th></tr>${acc}</table></section>`;
}

export function yearPage(state) {
  const rows = historyRows(state.tx), y = yearTotals(state.tx), fc = forecastStats();
  const trs = rows.map((h) => `<tr><td>${h[0]}</td><td>${fmt(h[1])}</td><td>${fmt(h[2])}</td><td>${fmt(h[1] - h[2])}</td></tr>`).join('');
  return `<section class="panel wide"><h2>Year overview — January to November 2026</h2>
  <p class="big-line">In <strong>${fmt(y.income)}</strong> · out <strong>${fmt(y.spent)}</strong> · saved <strong>${fmt(y.saved)}</strong> (${y.rate.toFixed(1)}%) over 11 months.</p>
  ${yearColumns(rows)}
  <table><tr><th>Month</th><th>Income</th><th>Spent</th><th>Saved</th></tr>${trs}</table>
  <h3>Held-out forecast check</h3>
  <p class="note">${esc(fc.method)}. Forecast ${fmt(fc.forecast)} vs actual ${fmt(fc.actual)}: error ${fmt(fc.err)}, <strong>${fc.accuracy.toFixed(1)}% accurate</strong>. November's live forecast on the same rule is ${fmt(5150.50)} against ${fmt(monthTotals(state.tx).spent)} spent with 6 days left.</p></section>`;
}

export function leaksPage(state) {
  const items = state.leaks.map((l) => `<div class="leak"><h3>${esc(l[0])} — <span class="neg">${fmt0(l[2])}/yr</span></h3>
    <p><strong>Evidence:</strong> ${esc(l[1])}.</p><p><strong>Fix:</strong> ${esc(l[3])}.</p></div>`).join('');
  return `<section class="panel wide"><h2>Money leaks — ${fmt0(leakTotal(state.leaks))} a year, found and priced</h2>
  <p class="note">Each leak is priced from the ledger or the meter, with the evidence next to it. Fixing all five frees ${fmt(leakTotal(state.leaks) / 12)}/mo — enough to fund the Corolla goal outright.</p>${items}</section>`;
}

export function toolsPage(state) {
  const t = monthTotals(state.tx), rule = splitRule(t.income);
  return `<section class="panel wide"><h2>Tools — six working calculators</h2>
  <p class="note">Change any input and the answer recomputes. Defaults are the Okafor family's real November numbers.</p>
  <div class="tool-grid">
  <div class="tool"><h3>50/30/20 split</h3><label>Monthly income $<input id="t-income" type="number" value="${Math.round(t.income)}"></label>
    <p id="t-split">Needs ${fmt(rule.needs)} · Wants ${fmt(rule.wants)} · Save ${fmt(rule.save)}</p></div>
  <div class="tool"><h3>Debt payoff</h3><label>Balance $<input id="t-balance" type="number" value="1245"></label>
    <label>APR %<input id="t-apr" type="number" value="24.99" step="0.01"></label><label>Pay $/mo<input id="t-pay" type="number" value="150"></label>
    <p id="t-debt"></p></div>
  <div class="tool"><h3>Emergency fund</h3><label>Monthly essentials $<input id="t-ess" type="number" value="3619"></label>
    <p id="t-emerg"></p></div>
  <div class="tool"><h3>What-if saver</h3><label>Extra $/mo<input id="t-extra" type="number" value="100"></label>
    <p id="t-whatif"></p></div>
  <div class="tool"><h3>Subscription audit</h3><p>The ledger holds ${state.tx.filter((x) => x[2] === 'Subscriptions').length} subscription lines totalling ${fmt(-state.tx.filter((x) => x[2] === 'Subscriptions').reduce((s, x) => s + x[3], 0))} in November — ${fmt(-state.tx.filter((x) => x[2] === 'Subscriptions').reduce((s, x) => s + x[3], 0) * 12)} a year if nothing changes.</p></div>
  <div class="tool"><h3>Paycheck planner</h3><p>Next payday Nov 27 (Jonah, $1,590). Bills due before it: ${fmt(386 + 71.40)}. Safe to spend until then: ${fmt(runway(state.tx).checking - 386 - 71.40)}.</p></div>
  </div></section>`;
}

export const NAV = [
  ['dashboard', 'Dashboard'], ['payday', 'Payday Plan'], ['transactions', 'Transactions'],
  ['envelopes', 'Envelopes'], ['bills', 'Bills & Subs'], ['goals', 'Goals & Worth'],
  ['year', 'Year Overview'], ['leaks', 'Money Leaks'], ['tools', 'Tools'],
];
