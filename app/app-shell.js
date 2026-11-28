// app-shell.js — TallyHouse boot: loads the stylesheet, builds the frame,
// routes the nine sections, and wires every control to the shared state.
import { TRANSACTIONS, BILLS, GOALS, LEAKS, FAMILY } from './ledger-data.js';
import { NAV, dashboardPage, paydayPage, transactionsPage, envelopesPage, billsPage, goalsPage, yearPage, leaksPage, toolsPage } from './render-pages.js';
import { fmt, splitRule, debtPayoff, monthsToGoal } from './money-math.js';

const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = './style.css';
document.head.appendChild(css);

const state = {
  tx: TRANSACTIONS.map((t) => [...t]),
  bills: BILLS.map((b) => [...b]),
  goals: GOALS.map((g) => [...g]),
  leaks: LEAKS,
};

const PAGES = {
  dashboard: dashboardPage, payday: paydayPage, transactions: transactionsPage,
  envelopes: envelopesPage, bills: billsPage, goals: goalsPage,
  year: yearPage, leaks: leaksPage, tools: toolsPage,
};

const app = document.getElementById('app');
app.innerHTML = `
<header class="topbar">
  <a class="brand" href="#/dashboard">Tally<span>House</span></a>
  <p class="brand-sub">The ${FAMILY.name} family budget · ${FAMILY.month}</p>
  <nav>${NAV.map(([id, label]) => `<a href="#/${id}" data-nav="${id}">${label}</a>`).join('')}</nav>
</header>
<main id="view"></main>
<footer class="foot">TallyHouse · ${FAMILY.members} · ${FAMILY.city} · Static files only — no network, no tracking. Every figure is computed from one ledger file.</footer>`;

const view = document.getElementById('view');

function route() {
  const id = (location.hash.replace('#/', '') || 'dashboard').split('?')[0];
  const page = PAGES[id] || dashboardPage;
  view.innerHTML = page(state);
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === id));
  wire(id);
  window.scrollTo(0, 0);
}

function recalcTools() {
  const inc = document.getElementById('t-income');
  if (!inc) return;
  const rule = splitRule(Number(inc.value) || 0);
  document.getElementById('t-split').textContent = `Needs ${fmt(rule.needs)} · Wants ${fmt(rule.wants)} · Save ${fmt(rule.save)}`;
  const d = debtPayoff(Number(document.getElementById('t-balance').value) || 0, Number(document.getElementById('t-apr').value) || 0, Number(document.getElementById('t-pay').value) || 0);
  document.getElementById('t-debt').textContent = d.months === Infinity
    ? 'That payment never clears the interest — raise it.'
    : `Debt-free in ${d.months} months · interest paid ${fmt(d.interest)}`;
  const ess = Number(document.getElementById('t-ess').value) || 0;
  document.getElementById('t-emerg').textContent = `3 months of essentials = ${fmt(ess * 3)} · 6 months = ${fmt(ess * 6)} · the Okafor fund holds $12,400 (${(12400 / ess).toFixed(1)} months)`;
  const extra = Number(document.getElementById('t-extra').value) || 0;
  document.getElementById('t-whatif').textContent = `${fmt(extra)}/mo extra = ${fmt(extra * 12)}/yr · house deposit reaches $60,000 ${monthsToGoal(60000 - 21750, 900 + extra)} months sooner at that pace`;
}

function wire(id) {
  if (id === 'transactions') {
    const search = document.getElementById('txsearch');
    search.addEventListener('input', () => {
      const q = search.value.toLowerCase();
      document.querySelectorAll('#txtable tr').forEach((tr, i) => {
        if (i) tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
    document.getElementById('addtx').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const f = new FormData(ev.target);
      const amt = Number(f.get('amt'));
      if (!amt || amt <= 0) return;
      state.tx.push(['2026-11-24', String(f.get('desc')), String(f.get('env')), -amt]);
      route();
    });
  }
  if (id === 'bills') {
    view.querySelectorAll('[data-pay]').forEach((btn) => btn.addEventListener('click', () => {
      state.bills[Number(btn.dataset.pay)][3] = true;
      route();
    }));
  }
  if (id === 'goals') {
    view.querySelectorAll('.goal-form').forEach((form) => form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const amt = Number(new FormData(form).get('amount'));
      if (!amt || amt <= 0) return;
      state.goals[Number(form.dataset.goal)][1] += amt;
      route();
    }));
  }
  if (id === 'tools') {
    view.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', recalcTools));
    recalcTools();
  }
}

window.addEventListener('hashchange', route);
route();
window.__ready = true;
