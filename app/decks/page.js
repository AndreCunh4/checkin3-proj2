'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import { decksData } from '@/data/decksData'
import styles from './decks.module.css'

export default function DecksPage() {
  const [selectedDeck, setSelectedDeck] = useState(null)

  const openDeckDetails = (deck) => {
    setSelectedDeck(deck)
  }

  const closeDeckDetails = () => {
    setSelectedDeck(null)
  }

  const totalCards = (deck) => {
    return deck.cards.reduce((total, card) => total + card.quantidade, 0)
  }

  const winRate = (deck) => {
    const total = deck.wins + deck.losses
    return total > 0 ? Math.round((deck.wins / total) * 100) : 0
  }

  return (
    <>
      <Header />
      <main className="main">
        <div className={styles.decks__header}>
          <h1 className={styles.decks__title}>Meus Decks</h1>
          <p className={styles.decks__subtitle}>
            Gerencie e visualize seus decks de batalha
          </p>
          <button className={styles.create__button}>
            + Criar Novo Deck
          </button>
        </div>

        <div className={styles.decks__grid}>
          {decksData.map((deck) => (
            <div key={deck.id} className={styles.deck__card}>
              {deck.isFavorite && (
                <div className={styles.deck__favorite}>★ Favorito</div>
              )}
              
              <div className={styles.deck__type_badge}>
                <span className={`${styles.type__icon} ${styles[`type__${deck.type}`]}`}>
                  {deck.type}
                </span>
              </div>

              <h3 className={styles.deck__name}>{deck.name}</h3>
              <p className={styles.deck__description}>{deck.description}</p>

              <div className={styles.deck__stats}>
                <div className={styles.deck__stat}>
                  <span className={styles.stat__value}>{totalCards(deck)}</span>
                  <span className={styles.stat__label}>Cards</span>
                </div>
                <div className={styles.deck__stat}>
                  <span className={styles.stat__value}>{deck.wins}</span>
                  <span className={styles.stat__label}>Vitórias</span>
                </div>
                <div className={styles.deck__stat}>
                  <span className={styles.stat__value}>{winRate(deck)}%</span>
                  <span className={styles.stat__label}>Win Rate</span>
                </div>
              </div>

              <div className={styles.deck__actions}>
                <button
                  className={styles.action__button}
                  onClick={() => openDeckDetails(deck)}
                >
                  Ver Detalhes
                </button>
                <button className={styles.action__button_secondary}>
                  Editar
                </button>
              </div>

              <div className={styles.deck__date}>
                Criado em: {new Date(deck.createdAt).toLocaleDateString('pt-BR')}
              </div>
            </div>
          ))}
        </div>

        {/* Modal de Detalhes do Deck */}
        {selectedDeck && (
          <div className={styles.modal__overlay} onClick={closeDeckDetails}>
            <div className={styles.modal__content} onClick={(e) => e.stopPropagation()}>
              <button className={styles.modal__close} onClick={closeDeckDetails}>
                ✕
              </button>

              <div className={styles.modal__header}>
                <h2 className={styles.modal__title}>{selectedDeck.name}</h2>
                <span className={`${styles.modal__type} ${styles[`type__${selectedDeck.type}`]}`}>
                  {selectedDeck.type}
                </span>
              </div>

              <p className={styles.modal__description}>{selectedDeck.description}</p>

              <div className={styles.modal__stats}>
                <div className={styles.modal__stat}>
                  <div className={styles.stat__number}>{totalCards(selectedDeck)}</div>
                  <div className={styles.stat__text}>Total de Cards</div>
                </div>
                <div className={styles.modal__stat}>
                  <div className={styles.stat__number}>{selectedDeck.wins}</div>
                  <div className={styles.stat__text}>Vitórias</div>
                </div>
                <div className={styles.modal__stat}>
                  <div className={styles.stat__number}>{selectedDeck.losses}</div>
                  <div className={styles.stat__text}>Derrotas</div>
                </div>
                <div className={styles.modal__stat}>
                  <div className={styles.stat__number}>{winRate(selectedDeck)}%</div>
                  <div className={styles.stat__text}>Win Rate</div>
                </div>
              </div>

              <h3 className={styles.cards__title}>Cards no Deck</h3>
              <div className={styles.cards__list}>
                {selectedDeck.cards.map((card, index) => (
                  <div key={index} className={styles.card__item}>
                    <span className={styles.card__name}>{card.pokemon}</span>
                    <span className={styles.card__quantity}>×{card.quantidade}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  )
}
