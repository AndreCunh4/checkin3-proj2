'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import { friendsData } from '@/data/friendsData'
import { cardsData } from '@/data/cardsData'
import styles from './friend.module.css'

export default function FriendPage() {
  const params = useParams()
  const friendId = parseInt(params.id)
  
  const friend = friendsData.find(f => f.id === friendId)

  if (!friend) {
    return (
      <>
        <Header />
        <main className="main">
          <div className={styles.not_found}>
            <h1>Amigo não encontrado</h1>
            <Link href="/amigos" className={styles.back_button}>
              ← Voltar para Amigos
            </Link>
          </div>
        </main>
      </>
    )
  }

  // Combinar dados da coleção do amigo com dados completos dos cards
  const friendCards = cardsData.map(card => {
    const friendCard = friend.collection.find(fc => fc.pokemon === card.pokemon)
    return {
      ...card,
      quantidade: friendCard ? friendCard.quantidade : 0
    }
  })

  const collectedCards = friendCards.filter(card => card.quantidade > 0)
  const missingCards = friendCards.filter(card => card.quantidade === 0)

  return (
    <>
      <Header />
      <main className="main">
        <Link href="/amigos" className={styles.back_link}>
          ← Voltar
        </Link>

        <div className={styles.friend__profile}>
          <div className={styles.profile__header}>
            <img
              src={friend.avatar}
              alt={friend.name}
              className={styles.profile__avatar}
            />
            <div className={styles.profile__info}>
              <h1 className={styles.profile__name}>{friend.name}</h1>
              <div className={styles.profile__level}>Nível {friend.level}</div>
              <div className={styles.profile__favorite}>
                <span>Tipo favorito:</span>
                <span className={`${styles.type__badge} ${styles[`type__${friend.favoriteType}`]}`}>
                  {friend.favoriteType}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.profile__stats}>
            <div className={styles.stat__card}>
              <div className={styles.stat__number}>{friend.totalCards}</div>
              <div className={styles.stat__label}>Total de Cards</div>
            </div>
            <div className={styles.stat__card}>
              <div className={styles.stat__number}>{friend.collectedCards}</div>
              <div className={styles.stat__label}>Cards Coletados</div>
            </div>
            <div className={styles.stat__card}>
              <div className={styles.stat__number}>
                {friend.totalCards - friend.collectedCards}
              </div>
              <div className={styles.stat__label}>Cards Faltando</div>
            </div>
            <div className={styles.stat__card}>
              <div className={styles.stat__number}>
                {Math.round((friend.collectedCards / friend.totalCards) * 100)}%
              </div>
              <div className={styles.stat__label}>Progresso</div>
            </div>
          </div>
        </div>

        <div className={styles.collection__section}>
          <h2 className={styles.section__title}>Coleção de {friend.name}</h2>
          
          <div className={styles.tabs}>
            <button className={`${styles.tab} ${styles.tab__active}`}>
              Coletados ({collectedCards.length})
            </button>
            <button className={styles.tab}>
              Faltando ({missingCards.length})
            </button>
          </div>

          <div className={styles.cards__grid}>
            {collectedCards.map((card) => (
              <div key={card.pokemon} className={styles.card}>
                <img
                  src={card.src}
                  alt={card.alt}
                  className={styles.card__image}
                />
                <h3 className={styles.card__name}>{card.pokemon}</h3>
                <div className={styles.card__quantity}>
                  <span className={styles.quantity__label}>Quantidade:</span>
                  <span className={styles.quantity__value}>×{card.quantidade}</span>
                </div>
              </div>
            ))}
          </div>

          {collectedCards.length === 0 && (
            <div className={styles.empty__state}>
              <p>{friend.name} ainda não coletou nenhum card.</p>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
