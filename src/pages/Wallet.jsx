import { calculateTotalUsd } from '../data/mockData'
import { ReceiveIcon, SendIcon, SwapIcon } from '../components/Icons'

const fmtMoney = (n) =>
  n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

export default function Wallet({ coins, onSend, onReceive, onSwap }) {
  const total = calculateTotalUsd(coins)

  return (
    <>
      <div className="balance-card">
        <div className="balance-row">
          <div>
            <div className="balance-label">Total Balance</div>
            <div className="balance-value">{fmtMoney(total)}</div>
            <span className="balance-change">▲ 12.4% this month</span>
          </div>
        </div>
      </div>

      <div className="actions">
        <button className="action-btn primary" onClick={onSend}>
          <SendIcon /> Send
        </button>
        <button className="action-btn" onClick={onReceive}>
          <ReceiveIcon /> Receive
        </button>
        <button className="action-btn" onClick={onSwap}>
          <SwapIcon /> Swap
        </button>
      </div>

      <div className="section-title">
        <span>My Assets</span>
        <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          {coins.length} assets
        </span>
      </div>

      <div className="assets-grid">
        {coins.map((coin) => (
          <div className="coin-card" key={coin.id}>
            <div className="coin-top">
              <span className="coin-icon" style={{ background: coin.color }}>
                {coin.icon}
              </span>
              <div>
                <div className="coin-name">{coin.name}</div>
                <div className="coin-symbol">{coin.symbol}</div>
              </div>
              <span
                className={
                  'coin-change ' + (coin.change >= 0 ? 'pos' : 'neg')
                }
              >
                {coin.change >= 0 ? '+' : ''}
                {coin.change}%
              </span>
            </div>
            <div className="coin-values">
              <span className="coin-amount">
                {coin.amount.toLocaleString('en-US', {
                  maximumFractionDigits: 6,
                })}{' '}
                {coin.symbol}
              </span>
              <span className="coin-usd">{fmtMoney(coin.amount * coin.price)}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
