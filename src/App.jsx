import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Header from './components/Header'
import Wallet from './pages/Wallet'
import History from './pages/History'
import SendModal from './components/SendModal'
import ReceiveModal from './components/ReceiveModal'
import SwapModal from './components/SwapModal'
import { COINS, TRANSACTIONS } from './data/mockData'

function Toast({ message }) {
  return <div className="toast">{message}</div>
}

export default function App() {
  const [coins, setCoins] = useState(COINS)
  const [transactions, setTransactions] = useState(TRANSACTIONS)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  const addTransaction = (tx, customId) => {
    setTransactions((prev) => [
      { id: customId || `tx-${Date.now()}`, ...tx },
      ...prev,
    ])
  }

  const handleSent = (tx) => {
    setCoins((prev) =>
      prev.map((c) =>
        c.symbol === tx.coin ? { ...c, amount: Math.max(0, c.amount - tx.amount) } : c,
      ),
    )
    addTransaction(tx)
    showToast(`Sent ${tx.amount} ${tx.coin}`)
  }

  const handleSwapped = (tx) => {
    const [fromSym, toSym] = tx.coin.split(' → ')
    setCoins((prev) =>
      prev.map((c) => {
        if (c.symbol === fromSym)
          return { ...c, amount: Math.max(0, c.amount - tx.amount) }
        if (c.symbol === toSym) {
          const from = prev.find((x) => x.symbol === fromSym)
          const to = prev.find((x) => x.symbol === toSym)
          const received = tx.amount * (from.price / to.price) * 0.996
          return { ...c, amount: c.amount + received }
        }
        return c
      }),
    )
    addTransaction(tx)
    showToast(`Swapped ${tx.coin}`)
  }

  return (
    <ThemeProvider>
      <BrowserRouter basename="/demos/crypto-wallet">
        <div className="app">
          <Header />
          <main className="main">
            <div className="container">
              <Routes>
                <Route
                  path="/"
                  element={
                    <Wallet
                      coins={coins}
                      onSend={() => setModal('send')}
                      onReceive={() => setModal('receive')}
                      onSwap={() => setModal('swap')}
                    />
                  }
                />
                <Route
                  path="/history"
                  element={<History transactions={transactions} />}
                />
              </Routes>
            </div>
          </main>
          <footer className="footer">
            <div className="container">
              CryptoWallet · Portfolio demo · Data is mock
            </div>
          </footer>
        </div>

        {modal === 'send' && (
          <SendModal onClose={() => setModal(null)} onSent={handleSent} />
        )}
        {modal === 'receive' && (
          <ReceiveModal onClose={() => setModal(null)} />
        )}
        {modal === 'swap' && (
          <SwapModal onClose={() => setModal(null)} onSwapped={handleSwapped} />
        )}
        {toast && <Toast message={toast} />}
      </BrowserRouter>
    </ThemeProvider>
  )
}
