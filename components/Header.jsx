'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Header.module.css'

export default function Header() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Minha Coleção' },
    { href: '/amigos', label: 'Amigos' },
    { href: '/decks', label: 'Meus Decks' },
  ]

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <Link href="/" className={styles.header__logo_link}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            height: '50px',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#ffa726'
          }}>
            🎮 PokéList TCG
          </div>
        </Link>
        
        <nav className={styles.header__nav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.nav__link} ${
                pathname === item.href ? styles.nav__link_active : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}