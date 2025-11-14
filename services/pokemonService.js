// services/pokemonService.js

const BASE_URL = 'https://pokeapi.co/api/v2'

// Buscar dados de um Pokémon específico por nome
export const getPokemonByName = async (name) => {
  try {
    const pokemonName = name.toLowerCase().replace(' ', '-')
    const response = await fetch(`${BASE_URL}/pokemon/${pokemonName}`)
    
    if (!response.ok) {
      throw new Error('Pokémon não encontrado')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Erro ao buscar Pokémon:', error)
    return null
  }
}

// Buscar dados de um Pokémon por ID
export const getPokemonById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${id}`)
    
    if (!response.ok) {
      throw new Error('Pokémon não encontrado')
    }
    
    return await response.json()
  } catch (error) {
    console.error('Erro ao buscar Pokémon:', error)
    return null
  }
}

// Traduzir tipos de Pokémon para português
export const translateType = (type) => {
  const translations = {
    normal: 'Normal',
    fire: 'Fogo',
    water: 'Água',
    electric: 'Elétrico',
    grass: 'Grama',
    ice: 'Gelo',
    fighting: 'Lutador',
    poison: 'Venenoso',
    ground: 'Terra',
    flying: 'Voador',
    psychic: 'Psíquico',
    bug: 'Inseto',
    rock: 'Pedra',
    ghost: 'Fantasma',
    dragon: 'Dragão',
    dark: 'Sombrio',
    steel: 'Metálico',
    fairy: 'Fada'
  }
  return translations[type] || type
}

// Traduzir nomes de stats
export const translateStat = (statName) => {
  const translations = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defesa',
    'special-attack': 'Atq. Especial',
    'special-defense': 'Def. Especial',
    speed: 'Velocidade'
  }
  return translations[statName] || statName
}

// Cores por tipo de Pokémon
export const getTypeColor = (type) => {
  const colors = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC'
  }
  return colors[type] || '#A8A878'
}

// Formatar altura (decimetros para metros)
export const formatHeight = (height) => {
  return (height / 10).toFixed(1) + ' m'
}

// Formatar peso (hectogramas para quilogramas)
export const formatWeight = (weight) => {
  return (weight / 10).toFixed(1) + ' kg'
}

// Formatar nome da habilidade
export const formatAbilityName = (name) => {
  return name
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
