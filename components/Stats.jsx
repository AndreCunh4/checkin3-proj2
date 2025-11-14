import styles from './Stats.module.css'

export default function Stats({ totalCards, collectedCards, missingCards }) {
  return (
    <section className={styles.stats}>
      <div className={styles.stats__item}>
        <div className={styles.stats__number}>{totalCards}</div>
        <div className={styles.stats__label}>Total de Cards</div>
      </div>
      <div className={styles.stats__item}>
        <div className={styles.stats__number}>{collectedCards}</div>
        <div className={styles.stats__label}>Cards Coletados</div>
      </div>
      <div className={styles.stats__item}>
        <div className={styles.stats__number}>{missingCards}</div>
        <div className={styles.stats__label}>Cards Faltando</div>
      </div>
    </section>
  )
}
