import styles from './Filters.module.css'

export default function Filters({ 
  currentFilter, 
  setCurrentFilter, 
  searchTerm, 
  setSearchTerm,
  onReset,
  onExport
}) {
  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'owned', label: 'Coletados' },
    { id: 'missing', label: 'Faltando' },
    { id: 'common', label: 'Comum' },
    { id: 'rare', label: 'Raro' },
  ]

  return (
    <section className={styles.filters}>
      <div className={styles.filters__top}>
        <input
          type="text"
          className={styles.search_input}
          placeholder="Buscar Pokémon..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div className={styles.filter_buttons}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`${styles.filter_btn} ${currentFilter === filter.id ? styles.active : ''}`}
              onClick={() => setCurrentFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className={styles.filters__actions}>
        <button className={styles.action_btn} onClick={onReset}>
          Resetar Coleção
        </button>
        <button className={styles.action_btn} onClick={onExport}>
          Exportar Dados
        </button>
      </div>
    </section>
  )
}
