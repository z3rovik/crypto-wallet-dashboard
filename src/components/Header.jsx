import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { MoonIcon, SunIcon } from './Icons'

export default function Header() {
  const { theme, toggle } = useTheme()

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <span className="logo-badge">CW</span>
          <span>CryptoWallet</span>
        </div>

        <nav className="tabs">
          <NavLink
            to="/"
            end
            className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}
          >
            Wallet
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}
          >
            History
          </NavLink>
        </nav>

        <div className="header-right">
          <button
            className="theme-toggle"
            onClick={toggle}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <span className="avatar">AK</span>
        </div>
      </div>
    </header>
  )
}
