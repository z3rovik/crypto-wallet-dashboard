import { useState } from 'react'
import { COINS } from '../data/mockData'
import { ArrowDownUpIcon, ArrowLeftIcon, ArrowRightIcon } from '../components/Icons'

const FILTERS = ['All', 'Received', 'Sent', 'Swaps']

const STATUS_LABEL = { completed: 'Completed', pending: 'Pending', failed: 'Failed' }

const coinMeta = (symbol) => {
  const base = symbol.split(' ')[0].replace('→', '').trim()
  const coin = COINS.find((c) => c.symbol === base)
  return coin ? { color: coin.color, icon: coin.icon } : { color: '#64748b', icon: '◆' }
}

const fmtAmount = (n) =>
  n.toLocaleString('en-US', { maximumFractionDigits: 6 })

export default function History({ transactions }) {
  const [filter, setFilter] = useState('All')

  const filtered = transactions.filter((t) => {
    if (filter === 'All') return true
    if (filter === 'Received') return t.type === 'in'
    if (filter === 'Sent') return t.type === 'out'
    if (filter === 'Swaps') return t.type === 'swap'
    return true
  })

  const typeIcon = (type) => {
    if (type === 'in') return <ArrowLeftIcon />
    if (type === 'out') return <ArrowRightIcon />
    return <ArrowDownUpIcon />
  }

  const typeLabel = (t) =>
    t.type === 'in' ? `Received ${t.coin}` : t.type === 'out' ? `Sent ${t.coin}` : t.coin

  const sign = (t) => {
    if (t.type === 'in') return '+'
    if (t.type === 'out') return '-'
    return '⇄ '
  }

  return (
    <>
      <div className="section-title">
        <span>Transaction History</span>
        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {filtered.length} transactions
        </span>
      </div>

      <div className="history-filter">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={'chip' + (filter === f ? ' active' : '')}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty">No transactions found</div>
      ) : (
        <div className="tx-list">
          {filtered.map((t) => {
            const meta = coinMeta(t.coin)
            return (
              <div className="tx-item" key={t.id}>
                <span className={'tx-icon ' + t.type} style={{ background: `${meta.color}22`, color: meta.color }}>
                  {typeIcon(t.type)}
                </span>
                <div className="tx-main">
                  <div className="tx-title">{typeLabel(t)}</div>
                  <div className="tx-sub">
                    {t.counterparty} · {t.date}
                  </div>
                </div>
                <div className="tx-right">
                  <div className={'tx-amount ' + (t.type === 'in' ? 'pos' : 'neg')}>
                    {sign(t)}
                    {fmtAmount(t.amount)} {t.coin.includes('→') ? '≈' : t.coin}
                  </div>
                  <span className={'tx-status ' + t.status}>
                    {STATUS_LABEL[t.status]}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}
