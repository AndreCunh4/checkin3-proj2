'use client'

import { useEffect, useState } from 'react'
import styles from './PokemonModal.module.css'
import { 
  getPokemonByName, 
  translateType, 
  translateStat,
  getTypeColor,
  formatHeight,
  formatWeight,
  formatAbilityName
} from '@/services/pokemonService'

export default function PokemonModal({ pokemonName, onClose }) {
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (pokemonName) {
      loadPokemonDetails()
    }
  }, [pokemonName])

  const loadPokemonDetails = async () => {
    setLoading(true)
    setError(null)
    
    const data = await getPokemonByName(pokemonName)
    
    if (data) {
      setPokemon(data)
    } else {
      setError('Não foi possível carregar os dados do Pokémon')
    }
    
    setLoading(false)
  }

  if (!pokemonName) return null

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ✕
        </button>
        
        {loading && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Carregando dados da PokéAPI...</p>
          </div>
        )}

        {error && (
          <div className={styles.error}>
            <p>❌ {error}</p>
            <button onClick={loadPokemonDetails} className={styles.retryButton}>
              Tentar Novamente
            </button>
          </div>
        )}

        {!loading && !error && pokemon && (
          <>
            {/* Cabeçalho */}
            <div className={styles.header}>
              <h2>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
              <span className={styles.pokemonId}>
                #{String(pokemon.id).padStart(3, '0')}
              </span>
            </div>

            {/* Imagem */}
            <div className={styles.imageSection}>
              <img 
                src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
                className={styles.pokemonImage}
              />
            </div>

            {/* Tipos */}
            <div className={styles.types}>
              {pokemon.types.map((type) => (
                <span 
                  key={type.type.name}
                  className={styles.typeBadge}
                  style={{ backgroundColor: getTypeColor(type.type.name) }}
                >
                  {translateType(type.type.name)}
                </span>
              ))}
            </div>

            {/* Informações Básicas */}
            <div className={styles.info}>
              <div className={styles.infoItem}>
                <span className={styles.label}>Altura</span>
                <span className={styles.value}>{formatHeight(pokemon.height)}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.label}>Peso</span>
                <span className={styles.value}>{formatWeight(pokemon.weight)}</span>
              </div>
            </div>

            {/* Estatísticas */}
            <div className={styles.statsSection}>
              <h3>📊 Estatísticas Base</h3>
              {pokemon.stats.map((stat) => {
                const statName = translateStat(stat.stat.name)
                const percentage = (stat.base_stat / 255) * 100

                return (
                  <div key={stat.stat.name} className={styles.statRow}>
                    <span className={styles.statName}>{statName}</span>
                    <div className={styles.statBarContainer}>
                      <div 
                        className={styles.statBar}
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: percentage > 70 ? '#4caf50' : percentage > 40 ? '#ff9800' : '#f44336'
                        }}
                      />
                    </div>
                    <span className={styles.statValue}>{stat.base_stat}</span>
                  </div>
                )
              })}
            </div>

            {/* Habilidades */}
            <div className={styles.abilitiesSection}>
              <h3>⚡ Habilidades</h3>
              <div className={styles.abilities}>
                {pokemon.abilities.map((ability) => (
                  <span 
                    key={ability.ability.name} 
                    className={styles.abilityBadge}
                  >
                    {formatAbilityName(ability.ability.name)}
                    {ability.is_hidden && ' (Oculta)'}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer com informação da API */}
            <div className={styles.footer}>
              <small>✨ Dados obtidos da PokéAPI</small>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
