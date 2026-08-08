import { useMemo, useState } from 'react'
import Modal from './Modal'
import CoinSelect from './CoinSelect'
import { COINS, FEE_RATES } from '../data/mockData'

const fmt = (n) =>
  n.toLocaleString('en-US', { maximumFractionDigits: 6 })

export default function SendModal({ onClose, onSent }) {
  const [coinId, setCoinId] = useState(COINS[0].id)
  const [address, setAddress] = useState('')
  const [amount, setAmount] = useState('')

  const coin = COINS.find((c) => c.id === coinId)
  const fee = FEE_RATES[coin.id]
  const amountNum = parseFloat(amount) || 0

  const usdValue = useMemo(
    () => amountNum * coin.price,
    [amountNum, coin.price],
  )
  const totalFiat = fee * coin.price

  const valid =
    address.trim().length >= 6 &&
    amountNum > 0 &&
    amountNum <= coin.amount

  const handleConfirm = () => {
    if (!valid) return
    onSent({
      type: 'out',
      coin: coin.symbol,
      amount: amountNum,
      counterparty: `${address.slice(0, 6)}...${address.slice(-4)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'pending',
    })
    onClose()
  }

  return (
    <Modal title="Send" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleConfirm()
        }}
      >
        <CoinSelect coins={COINS} value={coinId} onChange={setCoinId} />

        <div className="field">
          <label className="field-label" htmlFor="recipient">
            Recipient address
          </label>
          <input
            id="recipient"
            className="input"
            placeholder={`Enter ${coin.symbol} address`}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            spellCheck={false}
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="send-amount">
            Amount
          </label>
          <div className="amount-wrap">
            <input
              id="send-amount"
              className="input amount-input"
              type="number"
              min="0"
              step="any"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button
              type="button"
              className="max-btn"
              onClick={() => setAmount(String(coin.amount))}
            >
              MAX
            </button>
            {amountNum > 0 && (
              <span className="amount-usd">${usdValue.toFixed(2)}</span>
            )}
          </div>
          <div style={{ marginTop: 6, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Available: {fmt(coin.amount)} {coin.symbol} (${(coin.amount * coin.price).toFixed(2)})
          </div>
        </div>

        <div className="summary">
          <div className="summary-row">
            <span className="key">Network fee</span>
            <span className="val">
              {fmt(fee)} {coin.symbol} (${totalFiat.toFixed(2)})
            </span>
          </div>
          <div className="summary-row">
            <span className="key">You send</span>
            <span className="val">
              {fmt(amountNum)} {coin.symbol} (${usdValue.toFixed(2)})
            </span>
          </div>
          <div className="summary-row total">
            <span className="key">Total</span>
            <span className="val">
              ${(usdValue + totalFiat).toFixed(2)}
            </span>
          </div>
        </div>

        <button className="btn btn-primary" type="submit" disabled={!valid}>
          Confirm
        </button>
      </form>
    </Modal>
  )
}
