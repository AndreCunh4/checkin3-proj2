# 🎮 Pokelist TCG - Coleção Completa

Gerenciador completo de coleção de cartas Pokémon TCG desenvolvido em Next.js com React. Gerencie sua coleção, veja amigos e organize seus decks!

## ✨ Funcionalidades

### 📊 Minha Coleção
- ✅ Visualização de 26+ cards Pokémon
- ✅ Sistema de contagem (botões +/-)
- ✅ Estatísticas em tempo real
- ✅ 5 filtros: Todos, Coletados, Faltando, Comum, Raro
- ✅ Busca por nome do Pokémon
- ✅ Persistência automática (localStorage)
- ✅ Exportar coleção em JSON
- ✅ Resetar coleção

### 👥 Amigos
- ✅ Lista de 5 amigos com avatares únicos
- ✅ Ver coleção completa de cada amigo
- ✅ Estatísticas de progresso (nível, cards coletados)
- ✅ Tipo favorito identificado por cor
- ✅ Barra de progresso visual

### 🎴 Decks
- ✅ 4 decks pré-criados
- ✅ Estatísticas (vitórias, derrotas, win rate)
- ✅ Sistema de favoritos
- ✅ Modal de detalhes com lista completa de cards
- ✅ Tipos identificados por cores

### 🎨 Design
- ✅ Interface moderna e responsiva
- ✅ Animações suaves
- ✅ Mobile, Tablet e Desktop
- ✅ Cores temáticas por tipo de Pokémon

---

## 🚀 Como Rodar

### Pré-requisitos
- **Node.js** versão 18 ou superior ([Download](https://nodejs.org))

### Instalação

```bash
# 1. Entre na pasta do projeto
cd pokelist-tcg-completo

# 2. Instale as dependências
npm install

# 3. Execute o servidor de desenvolvimento
npm run dev

# 4. Abra no navegador
# http://localhost:3000
```

### ⚠️ IMPORTANTE
Antes de rodar, adicione a logo do Pokémon:
- Coloque `pokemon_tcgp_logo.png` em `public/img/`
- Se não tiver a logo, o projeto funciona normalmente (só não mostra a imagem)

---

## 📁 Estrutura do Projeto

```
pokelist-tcg-completo/
├── app/
│   ├── layout.js              # Layout raiz
│   ├── page.js                # Página principal (Minha Coleção)
│   ├── globals.css            # Estilos globais
│   │
│   ├── amigos/                # Páginas de Amigos
│   │   ├── page.js            # Lista de amigos
│   │   ├── amigos.module.css
│   │   └── [id]/              # Página individual
│   │       ├── page.js
│   │       └── friend.module.css
│   │
│   └── decks/                 # Página de Decks
│       ├── page.js
│       └── decks.module.css
│
├── components/                # Componentes React
│   ├── Header.jsx             # Menu de navegação
│   ├── Stats.jsx              # Estatísticas
│   ├── Filters.jsx            # Filtros e busca
│   ├── CardGrid.jsx           # Grade de cards
│   ├── Card.jsx               # Card individual
│   └── [*.module.css]         # Estilos de cada componente
│
├── data/                      # Dados da aplicação
│   ├── cardsData.js           # 26 cards Pokémon
│   ├── friendsData.js         # 5 amigos
│   └── decksData.js           # 4 decks
│
├── hooks/                     # Hooks customizados
│   └── useLocalStorage.js     # Persistência automática
│
├── public/                    # Arquivos públicos
│   └── img/                   # Imagens
│       └── pokemon_tcgp_logo.png (adicionar)
│
├── package.json               # Dependências
├── next.config.js             # Configuração Next.js
├── jsconfig.json              # Paths aliases
└── README.md                  # Este arquivo
```

---

## 🎮 Como Usar

### Navegação
- **Minha Coleção**: Sua coleção pessoal de cards
- **Amigos**: Veja as coleções dos seus amigos
- **Meus Decks**: Gerencie seus decks de batalha

### Minha Coleção
1. **Adicionar cards**: Clique no botão **+**
2. **Remover cards**: Clique no botão **-**
3. **Buscar**: Digite o nome do Pokémon
4. **Filtrar**: Escolha entre Todos, Coletados, Faltando, Comum, Raro
5. **Exportar**: Baixe sua coleção em JSON
6. **Resetar**: Zere toda a coleção

### Amigos
1. Clique em **"Amigos"** no menu
2. Veja a lista de 5 amigos
3. Clique em qualquer amigo para ver sua coleção
4. Veja os cards que ele possui e as quantidades

### Decks
1. Clique em **"Meus Decks"** no menu
2. Veja seus 4 decks
3. Clique em **"Ver Detalhes"** para abrir o modal
4. Veja todos os cards do deck

---

## 🎨 Personalização

### Adicionar mais Pokémon
Edite `data/cardsData.js`:
```javascript
{
  pokemon: "Pikachu",
  src: "URL_DA_IMAGEM",
  alt: "Pikachu",
  quantidade: 0,
  rarity: "common|uncommon|rare|ultra-rare",
  type: "electric"
}
```

### Adicionar mais amigos
Edite `data/friendsData.js`:
```javascript
{
  id: 6,
  name: "Seu Amigo",
  avatar: "URL_DO_AVATAR",
  totalCards: 26,
  collectedCards: 15,
  level: 10,
  favoriteType: "fire",
  collection: [...]
}
```

### Adicionar mais decks
Edite `data/decksData.js`:
```javascript
{
  id: 5,
  name: "Meu Deck",
  description: "Descrição",
  type: "fire",
  cards: [...],
  wins: 0,
  losses: 0
}
```

### Mudar cores
Edite `app/globals.css` (variáveis CSS em `:root`)

---

## 📦 Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento (hot reload)
npm run build    # Build de produção
npm run start    # Servidor de produção
npm run lint     # Verificar erros
```

---

## 🌐 Deploy

### Vercel (Recomendado - Grátis)
1. Crie conta em [vercel.com](https://vercel.com)
2. Conecte seu repositório Git
3. Deploy automático!

### Netlify
1. Crie conta em [netlify.com](https://netlify.com)
2. Arraste a pasta do projeto
3. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`

---

## 🛠️ Tecnologias

- **Next.js 14** - Framework React com App Router
- **React 18** - Biblioteca UI
- **CSS Modules** - Estilos com escopo local
- **localStorage** - Persistência de dados

---

## 📊 Dados Incluídos

### 26 Cards Pokémon
Bulbasaur, Ivysaur, Venusaur, Venusaur EX, Caterpie, Metapod, Butterfree, Weedle, Kakuna, Beedrill, Oddish, Gloom, Vileplume, Paras, Parasect, Venonat, Venomoth, Bellsprout, Weepinbell, Victreebel, Exeggcute, Exeggutor, Exeggutor EX, Tangela, Scyther, Pinsir

### 5 Amigos
- Carlos Silva (Nv 12) - 18/26 cards
- Ana Costa (Nv 15) - 22/26 cards
- Bruno Santos (Nv 10) - 15/26 cards
- Mariana Oliveira (Nv 14) - 20/26 cards
- Rafael Ferreira (Nv 8) - 12/26 cards

### 4 Decks
- Deck Grama Inicial (12V/5D)
- Insetos Velozes (8V/3D)
- Evolução Suprema (15V/4D)
- Plantas Venenosas (6V/2D)

---

## 🐛 Solução de Problemas

### "npm" não é reconhecido
- Instale o Node.js: https://nodejs.org

### Porta 3000 em uso
```bash
npm run dev -- -p 3001
# Acesse: http://localhost:3001
```

### Erro "Cannot find module"
```bash
rm -rf node_modules
npm install
```

### Imagens não carregam
- Verifique conexão com internet (imagens são externas)
- Confira `next.config.js`

---

## 📚 Recursos Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [CSS Modules](https://github.com/css-modules/css-modules)

---

## 📝 Licença

Este é um projeto educacional para fins de demonstração.

---

## 🎉 Próximas Funcionalidades

- [ ] Sistema de trocas entre amigos
- [ ] Criar novos decks (interface pronta)
- [ ] Editar decks existentes
- [ ] Comparar coleção com amigos
- [ ] Rankings de jogadores
- [ ] Histórico de batalhas
- [ ] Backend real (Firebase/Supabase)
- [ ] Autenticação de usuários
- [ ] PWA (Progressive Web App)
- [ ] Modo offline

---

**Versão:** 2.0.0  
**Desenvolvido com ❤️ usando Next.js e React**  
**Novembro 2024**
