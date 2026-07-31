import { useState } from 'react'
import { Link } from 'react-router-dom'
import useCartStore from '../store/cartStore'

export default function Nav() {
  const itemCount = useCartStore((state) => state.getItemCount())
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="relative bg-ivory">
      <div className="flex items-center justify-between px-8 py-6">
        <Link to="/" className="font-serif text-2xl text-charcoal-text" onClick={closeMenu}>
          Esv.ng
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-sm uppercase tracking-wide text-charcoal-text">
          <Link to="/shop" className="hover:text-burgundy transition-colors">Shop</Link>
          <Link to="/bespoke" className="hover:text-burgundy transition-colors">Bespoke</Link>
          <Link to="/about" className="hover:text-burgundy transition-colors">About</Link>
          <Link to="/contact" className="hover:text-burgundy transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-5 font-sans text-sm text-charcoal-text">
          <Link to="/account" className="hidden md:inline hover:text-burgundy transition-colors">
            Account
          </Link>
          <Link to="/cart" className="hover:text-burgundy transition-colors">
            Cart ({itemCount})
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-px bg-charcoal-text transition-transform duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[3px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-charcoal-text transition-transform duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[3px]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-ivory border-t border-charcoal-text/10 flex flex-col px-8 py-6 gap-5 font-sans text-sm uppercase tracking-wide text-charcoal-text z-50">
          <Link to="/shop" onClick={closeMenu} className="hover:text-burgundy transition-colors">Shop</Link>
          <Link to="/bespoke" onClick={closeMenu} className="hover:text-burgundy transition-colors">Bespoke</Link>
          <Link to="/about" onClick={closeMenu} className="hover:text-burgundy transition-colors">About</Link>
          <Link to="/contact" onClick={closeMenu} className="hover:text-burgundy transition-colors">Contact</Link>
          <Link to="/account" onClick={closeMenu} className="hover:text-burgundy transition-colors">Account</Link>
        </div>
      )}
    </nav>
  )
}