'use client'

import Link from 'next/link'
import Header from '@/components/Header'
import { friendsData } from '@/data/friendsData'
import styles from './amigos.module.css'

export default function AmigosPage() {
  return (
    <>
      <Header />
      <main className="main">
        <div className={styles.amigos__header}>
          <h1 className={styles.amigos__title}>Meus Amigos</h1>
          <p className={styles.amigos__subtitle}>
            Veja as coleções e decks dos seus amigos
          </p>
        </div>

        <div className={styles.amigos__grid}>
          {friendsData.map((friend) => (
            <Link
              key={friend.id}
              href={`/amigos/${friend.id}`}
              className={styles.friend__card}
            >
              <div className={styles.friend__avatar_container}>
                <img
                  src={friend.avatar}
                  alt={friend.name}
                  className={styles.friend__avatar}
                />
                <div className={styles.friend__level}>Nv. {friend.level}</div>
              </div>

              <div className={styles.friend__info}>
                <h3 className={styles.friend__name}>{friend.name}</h3>
                
                <div className={styles.friend__stats}>
                  <div className={styles.friend__stat}>
                    <span className={styles.stat__label}>Coletados:</span>
                    <span className={styles.stat__value}>
                      {friend.collectedCards}/{friend.totalCards}
                    </span>
                  </div>
                  
                  <div className={styles.friend__stat}>
                    <span className={styles.stat__label}>Progresso:</span>
                    <span className={styles.stat__value}>
                      {Math.round((friend.collectedCards / friend.totalCards) * 100)}%
                    </span>
                  </div>
                </div>

                <div className={styles.friend__progress_bar}>
                  <div
                    className={styles.friend__progress_fill}
                    style={{
                      width: `${(friend.collectedCards / friend.totalCards) * 100}%`
                    }}
                  />
                </div>

                <div className={styles.friend__favorite}>
                  <span className={styles.favorite__label}>Tipo favorito:</span>
                  <span className={`${styles.favorite__type} ${styles[`type__${friend.favoriteType}`]}`}>
                    {friend.favoriteType}
                  </span>
                </div>
              </div>

              <div className={styles.friend__action}>
                Ver Coleção →
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
