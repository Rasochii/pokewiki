# Documentação — PokéWiki

## 1. Objetivo do projeto

O **PokéWiki** é um aplicativo mobile inspirado em uma Pokédex moderna. Permite que o usuário cadastre-se, busque Pokémon na [PokéAPI](https://pokeapi.co/), visualize detalhes, favorite criaturas e monte um time personalizado com até 6 Pokémon.

O projeto atende aos requisitos da disciplina AOP2, utilizando React Native com Expo, Context API, navegação por Drawer customizado e persistência em nuvem via Supabase.

---

## 2. Descrição das telas

### Splash
Tela inicial com logo e nome do app. Após 2 segundos redireciona para autenticação.

### Login / Cadastro
Formulário único com alternância entre modos. Campos: nome (cadastro), e-mail, senha e confirmar senha. Validações com React Hook Form.

### Busca
Lista os 151 Pokémon de Kanto em grade de 3 colunas. Campo de busca com debounce, filtro por favoritos e acesso ao menu lateral.

### Favoritos
Exibe apenas Pokémon marcados como favoritos, com opção de remover e abrir detalhes.

### Detalhes do Pokémon
Mostra imagem, descrição, atributos base, peso, altura e linha evolutiva. Permite favoritar e adicionar ao time.

### Meu Time
Grade 2x3 com slots vazios ou preenchidos. Modal para buscar e adicionar Pokémon, com filtro de favoritos.

### Drawer (menu lateral)
Navegação customizada com logo, nome do usuário, links para Busca, Favoritos, Meu Time e botão Sair.

---

## 3. Funcionalidades

| Funcionalidade | Implementação |
|--------------|---------------|
| Cadastro / Login | Supabase Auth (POST) |
| Busca de Pokémon | GET PokéAPI |
| Detalhes completos | GET pokemon + species + evolution-chain |
| Favoritos | Tabela `favorites` no Supabase |
| Time (máx. 6, sem duplicata) | Tabela `team_slots` no Supabase |
| Context API | AuthContext, FavoritesContext, TeamContext |
| FlatList | Busca, favoritos e modal do time |
| Tratamento de erros | Mensagens em português, Loading, EmptyState |

---

## 4. Justificativa das cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Vermelho | `#EF5350` | AppBar, botões primários, drawer ativo — remete à identidade Pokémon |
| Branco | `#FFFFFF` | Fundo das telas — leitura clara |
| Preto | `#121212` | Textos principais |
| Azul claro | `#42A5F5` | Rodapé dos cards e destaques secundários |
| Amarelo | `#FFCA28` | Ícone de favorito ativo |

Os cards usam cores por **tipo** (tabela do Figma), facilitando reconhecimento visual rápido na listagem.

---

## 5. Justificativa do design

O layout segue o [protótipo Figma](https://www.figma.com/design/BPYL474wP1XMCv1cUgFujY/AOP2_RafaelChiesquini?node-id=1-2&m=dev):

- **AppBar vermelha** com pokeball centralizada
- **Cards compactos** em 3 colunas estilo Pokédex
- **Formulários** com bordas simples e botão pill Login/Cadastro
- **Time** em slots com estado “Vazio” e ícone de adicionar

A navegação foi adaptada para **Drawer customizado** (requisito acadêmico), substituindo a navbar inferior do mockup.

---

## 6. Tecnologias utilizadas

- React Native 0.85 + Expo 56
- React Navigation (Drawer + Native Stack)
- Context API (`createContext`, `useContext`)
- Supabase (Auth + PostgreSQL)
- PokéAPI (REST GET)
- React Hook Form
- AsyncStorage (sessão Supabase)
- FlatList, Modal, Switch

---

## 7. Estrutura do projeto

```
├── App.js
├── components/     Header, PokemonCard, SearchInput, etc.
├── constants/      theme.js
├── context/        Auth, Favorites, Team
├── routes/         AuthStack, AppDrawer, CustomDrawerContent
├── screens/        Splash, Auth, Search, Favorites, Details, Team
├── services/       supabase, pokemonApi, auth, favorites, team
└── supabase/       schema.sql
```

---

## 8. Prints das telas (Figma)

Referência visual no arquivo Figma:

- **Splash** — node `6:998`
- **Login** — node `2:11`
- **Cadastro** — node `6:409`
- **Home / Busca** — node `6:951`
- **Favoritos** — node `25:482`
- **Detalhes** — node `25:719`
- **Meu Time** — node `37:244`
- **Modal do time** — node `39:549`

Link: https://www.figma.com/design/BPYL474wP1XMCv1cUgFujY/AOP2_RafaelChiesquini

---

## 9. Fluxo de navegação

```mermaid
flowchart TB
  Splash --> Auth
  Auth -->|sessão ativa| Drawer
  Drawer --> Busca
  Drawer --> Favoritos
  Drawer --> MeuTime
  Busca --> Detalhes
  Favoritos --> Detalhes
  MeuTime --> ModalAdicionar
  Detalhes -->|favoritar / time| Supabase
  Busca -->|GET| PokeAPI
```

---

## API REST

| Método | Recurso | Descrição |
|--------|---------|-----------|
| GET | `pokeapi.co/api/v2/pokemon` | Listagem e busca |
| GET | `pokeapi.co/api/v2/pokemon/{id}` | Detalhe |
| POST | Supabase Auth `signUp` / `signIn` | Usuário |
| POST | `favorites` insert | Favoritar |
| DELETE | `favorites` | Remover favorito |
| POST | `team_slots` insert | Adicionar ao time |
| DELETE | `team_slots` | Remover do time |
