import Card from './Card'
import styles from './CardGrid.module.css'

export default function CardGrid({ cards, onIncrease, onDecrease }) {
  if (!cards || cards.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Nenhum card encontrado</p>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <Card
          key={card.pokemon}
          pokemon={card.pokemon}
          src={card.src}
          alt={card.alt}
          quantidade={card.quantidade}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />
      ))}
    </div>
  )
}
