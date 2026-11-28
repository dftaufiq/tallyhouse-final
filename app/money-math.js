// money-math.js — every number TallyHouse shows is derived here from ledger-data.js.
import { TRANSACTIONS, ENVELOPES, BILLS, GOALS, ACCOUNTS, LEAKS, HISTORY, FORECAST_CHECK } from './ledger-data.js';

export const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const fmt0 = (n) => '$' + Math.round(n).toLocaleString('en-US');

export function monthTotals(tx = TRANSACTIONS) {
  const income = tx.filter((t) => t[3] > 0).reduce((s, t) => s + t[3], 0);
  const spent = -tx.filter((t) => t[3] < 0).reduce((s, t) => s + t[3], 0);
  return { income, spent, left: income - spent, rate: income ? ((income - spent) / income) * 100 : 0, count: tx.length };
}

export function envelopeRows(tx = TRANSACTIONS) {
  return ENVELOPES.map(([name, budget]) => {
    const spent = -tx.filter((t) => t[2] === name && t[3] < 0).reduce((s, t) => s + t[3], 0);
    return { name, budget, spent, left: budget - spent, pct: budget ? (spent / budget) * 100 : 0 };
  });
}

export function billStats(bills = BILLS) {
  const paid = bills.filter((b) => b[3]);
  const due = bills.filter((b) => !b[3]);
  return {
    paidCount: paid.length, total: bills.length,
    paidSum: paid.reduce((s, b) => s + b[2], 0),
    dueSum: due.reduce((s, b) => s + b[2], 0),
    next: due[0],
  };
}

export function goalStats(goals = GOALS) {
  return {
    saved: goals.reduce((s, g) => s + g[1], 0),
    target: goals.reduce((s, g) => s + g[2], 0),
    monthly: goals.reduce((s, g) => s + g[3], 0),
  };
}

export function netWorth(accounts = ACCOUNTS) {
  const assets = accounts.filter((a) => a[1] > 0).reduce((s, a) => s + a[1], 0);
  const debts = -accounts.filter((a) => a[1] < 0).reduce((s, a) => s + a[1], 0);
  return { assets, debts, worth: assets - debts };
}

export function leakTotal(leaks = LEAKS) {
  return leaks.reduce((s, l) => s + l[2], 0);
}

export function historyRows(tx = TRANSACTIONS) {
  const { spent } = monthTotals(tx);
  return HISTORY.map((h) => (h[0].startsWith('Nov') ? [h[0], h[1], spent] : h));
}

export function yearTotals(tx = TRANSACTIONS) {
  const rows = historyRows(tx);
  const income = rows.reduce((s, h) => s + h[1], 0);
  const spent = rows.reduce((s, h) => s + h[2], 0);
  return { income, spent, saved: income - spent, rate: (100 * (income - spent)) / income };
}

export function forecastStats() {
  const err = Math.abs(FORECAST_CHECK.actual - FORECAST_CHECK.forecast);
  return { ...FORECAST_CHECK, err, accuracy: 100 - (100 * err) / FORECAST_CHECK.actual };
}

// Payday runway: how many days the checking balance covers at November's daily burn.
export function runway(tx = TRANSACTIONS, accounts = ACCOUNTS) {
  const { spent } = monthTotals(tx);
  const checking = accounts[0][1];
  const dailyBurn = spent / 24;
  return { checking, dailyBurn, days: Math.floor(checking / dailyBurn), nextPayday: 'Fri Nov 27 — Jonah, $1,590' };
}

export function splitRule(income) {
  return { needs: income * 0.5, wants: income * 0.3, save: income * 0.2 };
}

export function debtPayoff(balance, aprPct, monthly) {
  const r = aprPct / 100 / 12;
  let bal = balance, months = 0, interest = 0;
  while (bal > 0 && months < 600) {
    const i = bal * r; interest += i; bal = bal + i - monthly; months++;
    if (monthly <= i && months === 1) return { months: Infinity, interest: Infinity };
  }
  return { months, interest };
}

export function monthsToGoal(target, monthly) {
  return Math.ceil(target / monthly);
}
