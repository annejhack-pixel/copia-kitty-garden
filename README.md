# 💙 🐱 Colega Gatinho - Jogo de Fusão de Frutas

Um jogo divertido e kawaii onde você gerencia uma fazenda de frutas, funde itens para evoluí-los e atende clientes fofos!

## 🎮 Como Jogar

### Geradores de Frutas
- **Cestas Vermelhas** 🧺: Geram maçã, laranja e uva (até 2 frutas cada)
- **Bolsas Azuis** 👝: Geram morango, banana e kiwi (até 2 frutas cada)
- Clique nas cestas/bolsas para gerar frutas
- As frutas aparecem sequencialmente no tabuleiro (da esquerda para direita, de cima para baixo)

### Sistema de Fusão
Combine 2 itens iguais para evoluir:

1. **Frutas** 🍎 → **Árvores** 🌳 (2 frutas = 1 árvore)
2. **Árvores** 🌳 → **Sucos** 🧃 (2 árvores = 1 suco)
3. **Sucos** 🧃 → **Tortas** 🥧 (2 sucos = 1 torta)
4. **Tortas** 🥧 → **Bolos** 🎂 (2 tortas = 1 bolo)
5. **Bolos** 🎂 → **Cesta Mista** 🧺 (2 bolos = 1 cesta mista)
6. **Cestas Mistas** → **Banquete Especial** 🎉 (2 cestas = 1 banquete)

### Clientes
- Clientes aparecem solicitando itens específicos
- Atenda os pedidos para ganhar moedas 💰 e gemas 💎
- Recompensas aumentam com o nível do item solicitado

### Controles
- **Clique**: Selecionar/mover itens ou gerar frutas
- **Arrastar**: Mover itens pelo tabuleiro
- **Fusão**: Arraste um item sobre outro igual para fundi-los

## 🛠️ Tecnologias Utilizadas

- **React 18** - Interface de usuário
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Vite** - Build tool
- **Radix UI** - Componentes de UI
- **Sonner** - Sistema de notificações
- **React Router** - Roteamento

## 📂 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes de UI (shadcn)
│   ├── ColegaGatinho.tsx
│   ├── CustomerArea.tsx
│   ├── GameBoard.tsx
│   ├── GameTile.tsx
│   └── TopBar.tsx
├── data/               # Dados do jogo
│   └── gameData.ts
├── hooks/              # Hooks customizados
│   └── useGameLogic.ts
├── pages/              # Páginas da aplicação
│   ├── Index.tsx
│   └── NotFound.tsx
├── types/              # Definições de tipos
│   └── game.ts
├── assets/             # Imagens e recursos
│   ├── apple.png
│   ├── banana.png
│   ├── basket.png
│   ├── colega-gatinho.png
│   ├── customer1.png
│   ├── grapes.png
│   ├── kiwi.png
│   ├── orange.png
│   ├── pouch.png
│   └── strawberry.png
└── lib/                # Utilitários
    └── utils.ts
```

## 🎨 Características do Design

- **Tema Kawaii**: Design fofo e colorido
- **Responsivo**: Funciona em desktop e mobile
- **Animações**: Transições suaves e efeitos visuais
- **Cores Temáticas**: Sistema de cores consistente
- **Feedback Visual**: Indicadores de nível, contadores e estados

## 🔧 Scripts Disponíveis

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Lint do código
npm run lint
```

## 🚀 Deploy

O projeto está configurado para deploy automático no Lovable. Para fazer deploy:

1. Clique no botão **"Publish"** no editor
2. Escolha um nome para seu app (ex: `cat-fruit-game.lovable.app`)
3. Seu jogo estará disponível online!

## 🐙 Conectar ao GitHub

### Usando a Integração Lovable (Recomendado)

1. No editor Lovable, clique em **GitHub** → **Connect to GitHub**
2. Autorize o Lovable GitHub App
3. Selecione sua conta/organização do GitHub
4. Clique em **Create Repository** no Lovable
5. Um repositório será criado automaticamente com todo o código

### Benefícios da Integração:
- ✅ Sync bidirecional automático (Lovable ↔ GitHub)
- ✅ Histórico de versões
- ✅ Possibilidade de desenvolvimento paralelo
- ✅ Deploy em qualquer plataforma

### Desenvolvimento Paralelo
Após conectar ao GitHub, você pode:
- Clonar o repo e desenvolver localmente
- Usar branches para features
- Fazer pull requests
- Continuar usando Lovable para desenvolvimento visual

## 📋 Roadmap

- [ ] Sistema de conquistas
- [ ] Mais tipos de geradores
- [ ] Modo multiplayer
- [ ] Sistema de power-ups
- [ ] Mais evoluções de itens
- [ ] Sons e música

## 🎯 Mecânicas do Jogo

### Sistema de Economia
- **Moedas**: Recompensa básica por atender clientes
- **Gemas**: Recompensa especial, baseada no nível do item

### Progressão
- Itens de nível mais alto dão recompensas maiores
- Cada gerador tem limite de 2 frutas
- Posicionamento estratégico no tabuleiro 10x7

### Estratégia
- Gerencie o espaço do tabuleiro eficientemente
- Planeje fusões para maximizar o espaço
- Priorize pedidos de alto valor
- Mantenha geradores ativos

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🎮 Créditos

Desenvolvido com ❤️ por Anne Jhackelini usando [Lovable](https://lovable.dev)

---

**Divirta-se jogando! 🐱🍎**
