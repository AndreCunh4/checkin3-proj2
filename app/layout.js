import './globals.css'

export const metadata = {
  title: 'Pokelist TCG - Sua Coleção Pokémon',
  description: 'Gerencie sua coleção de cartas Pokémon TCG, veja amigos e organize seus decks',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
