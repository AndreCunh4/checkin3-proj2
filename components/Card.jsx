'use client'

import { useState } from 'react'
import styles from './Card.module.css'
import PokemonModal from './PokemonModal'

export default function Card({ pokemon, src, alt, quantidade, onIncrease, onDecrease }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className={styles.card}>
        <div 
          className={styles.card__image_container}
          onClick={() => setShowModal(true)}
        >
          <img 
            className={styles.card__image} 
            src={src} 
            alt={alt}
          />
          <div className={styles.card__overlay}>
            <span className={styles.card__view_details}>
              👁️ Ver Detalhes
            </span>
          </div>
        </div>
        
        <h3 className={styles.card__title}>{pokemon}</h3>
        
        <div className={styles.card__controls}>
          <button
            className={styles.card__button}
            onClick={() => onDecrease(pokemon)}
            disabled={quantidade === 0}
          >
            -
          </button>
          <span className={styles.card__quantity}>{quantidade}</span>
          <button
            className={styles.card__button}
            onClick={() => onIncrease(pokemon)}
          >
            +
          </button>
        </div>
      </div>

      {showModal && (
        <PokemonModal 
          pokemonName={pokemon}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}
