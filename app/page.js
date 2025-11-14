'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Stats from '@/components/Stats'
import Filters from '@/components/Filters'
import CardGrid from '@/components/CardGrid'
import { cardsData as initialCardsData } from '@/data/cardsData'
import { useLocalStorage } from '@/hooks/useLocalStorage'

export default function Home() {
  const [cardsData, setCardsData] = useLocalStorage('pokemonCards', initialCardsData)
  const [currentFilter, setCurrentFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Filtrar os cards de acordo com o filtro e a busca
  const getFilteredCards = () => {
    let filteredCards = cardsData

    // Filtro por busca
    if (searchTerm) {
      filteredCards = filteredCards.filter(card =>
        card.pokemon.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtros por categoria
    switch (currentFilter) {
      case 'owned':
        filteredCards = filteredCards.filter(card => card.quantidade > 0)
        break
      case 'missing':
        filteredCards = filteredCards.filter(card => card.quantidade === 0)
        break
      case 'common':
        filteredCards = filteredCards.filter(card => card.rarity === 'common')
        break
      case 'rare':
        filteredCards = filteredCards.filter(card => card.rarity === 'rare' || card.rarity === 'ultra-rare')
        break
      default:
        break
    }

    return filteredCards
  }

  // Aumentar a quantidade de um card
  const increaseQuantity = (pokemon) => {
    setCardsData(prevCards =>
      prevCards.map(card =>
        card.pokemon === pokemon
          ? { ...card, quantidade: card.quantidade + 1 }
          : card
      )
    )
  }

  // Diminuir a quantidade de um card
  const decreaseQuantity = (pokemon) => {
    setCardsData(prevCards =>
      prevCards.map(card =>
        card.pokemon === pokemon && card.quantidade > 0
          ? { ...card, quantidade: card.quantidade - 1 }
          : card
      )
    )
  }

  // Resetar a coleção
  const resetCollection = () => {
    if (confirm('Tem certeza que deseja resetar toda a coleção?')) {
      setCardsData(initialCardsData)
    }
  }

  // Exportar os dados
  const exportData = () => {
    const data = JSON.stringify(cardsData, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'pokemon_collection.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const filteredCards = getFilteredCards()
  const totalCards = cardsData.length
  const collectedCards = cardsData.filter(card => card.quantidade > 0).length

  return (
    <>
      <Header />
      <main className="main">
        <Stats
          totalCards={totalCards}
          collectedCards={collectedCards}
          missingCards={totalCards - collectedCards}
        />
        <Filters
          currentFilter={currentFilter}
          setCurrentFilter={setCurrentFilter}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onReset={resetCollection}
          onExport={exportData}
        />
        <CardGrid
          cards={filteredCards}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
        />
      </main>
    </>
  )
}
