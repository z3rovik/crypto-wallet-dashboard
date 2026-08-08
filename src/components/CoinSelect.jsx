import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function CoinSelect({ coins, value, onChange, label }) {
  const [open, setOpen] = useState(false)
  const { theme } = useTheme()
  const selected = coins.find((c) => c.id === value)

  const toggle = () => setOpen((o) => !o)
  const pick = (id) => {
    onChange(id)
    setOpen(false)
  }

  return (
    <div className="field">
      {label && <span className="field-label">{label}</span>}
      <button type="button" className="coin-select" onClick={toggle}>
        {selected && (
          <>
            <span className="coin-icon" style={{ background: selected.color }}>
              {selected.icon}
            </span>
            <span style={{ textAlign: 'left' }}>
              <div className="coin-select-name">{selected.name}</div>
              <div className="coin-select-sub">
                {selected.symbol} · {selected.amount} available
              </div>
            </span>
            <span className="chev">{open ? '▲' : '▼'}</span>
          </>
        )}
      </button>
      {open && (
        <div
          className="modal-overlay"
          style={{ zIndex: 150, alignItems: 'flex-end', padding: 0 }}
          onClick={() => setOpen(false)}
        >
          <div
            data-theme={theme}
            className="coin-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle" />
            <h3 className="modal-title" style={{ marginBottom: 12 }}>
              Select asset
            </h3>
            {coins.map((c) => (
              <button
                type="button"
                key={c.id}
                className="coin-sheet-item"
                onClick={() => pick(c.id)}
              >
                <span className="coin-icon" style={{ background: c.color }}>
                  {c.icon}
                </span>
                <span className="coin-sheet-name">
                  {c.name}
                  <small>{c.symbol}</small>
                </span>
                <span className="coin-sheet-amt">{c.amount.toFixed(4)}</span>
                {c.id === value && <span className="sheet-check">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
