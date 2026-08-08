import { useMemo, useState } from 'react'
import Modal from './Modal'
import CoinSelect from './CoinSelect'
import { COINS } from '../data/mockData'
import { ArrowDownUpIcon } from './Icons'

const fmt = (n) =>
  n.toLocaleString('en-US', { maximumFractionDigits: 8 })

export default function SwapModal({ onClose, onSwapped }) {
  const [fromId, setFromId] = useState(COINS[0].id)
  const [toId, setToId] = useState(COINS[1].id)
  const [amount, setAmount] = useState('')

  const from = COINS.find((c) => c.id === fromId)
  const to = COINS.find((c) => c.id === toId)
  const amountNum = parseFloat(amount) || 0

  const spread = 0.004

  const rate = useMemo(
    () => (from.price / to.price) * (1 - spread),
    [from, to],
  )
  const received = amountNum * rate
  const fromUsd = amountNum * from.price
  const toUsd = received * to.price

  const swapCoins = () => {
    setFromId(toId)
    setToId(fromId)
    setAmount('')
  }

  const valid = amountNum > 0 && amountNum <= from.amount && fromId !== toId

  const handleSwap = () => {
    if (!valid) return
    onSwapped({
      type: 'swap',
      coin: `${from.symbol} → ${to.symbol}`,
      amount: amountNum,
      counterparty: `Swap · ${from.symbol} → ${to.symbol}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'completed',
    })
    onClose()
  }

  return (
    <Modal title="Swap" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSwap()
        }}
      >
        <div className="swap-box">
          <CoinSelect coins={COINS} value={fromId} onChange={setFromId} label="From" />
          <button
            type="button"
            className="swap-arrow"
            onClick={swapCoins}
            aria-label="Swap coins"
          >
            <ArrowDownUpIcon />
          </button>
          <CoinSelect coins={COINS} value={toId} onChange={setToId} label="To" />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="swap-amount">
            You send
          </label>
          <div className="amount-wrap">
            <input
              id="swap-amount"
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
              onClick={() => setAmount(String(from.amount))}
            >
              MAX
            </button>
            {amountNum > 0 && (
              <span className="amount-usd">${fromUsd.toFixed(2)}</span>
            )}
          </div>
        </div>

        <div className="summary">
          <div className="summary-row">
            <span className="key">Rate</span>
            <span className="val">
              1 {from.symbol} = {fmt(rate)} {to.symbol}
            </span>
          </div>
          <div className="summary-row">
            <span className="key">Network fee</span>
            <span className="val">≈ $1.20</span>
          </div>
          <div className="summary-row">
            <span className="key">You receive</span>
            <span className="val">
              {fmt(received)} {to.symbol}
            </span>
          </div>
          <div className="summary-row total">
            <span className="key">≈ Value</span>
            <span className="val">${toUsd.toFixed(2)}</span>
          </div>
        </div>

        <button className="btn btn-primary" type="submit" disabled={!valid}>
          Swap
        </button>
      </form>
    </Modal>
  )
}
