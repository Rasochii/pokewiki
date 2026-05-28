# PokéWiki

Aplicativo mobile de Pokédex desenvolvido com React Native e Expo para o projeto acadêmico AOP2.

## Pré-requisitos

- Node.js 20+ (recomendado)
- Conta no [Supabase](https://supabase.com)
- **Expo Go** atualizado na Play Store / App Store (projeto usa **Expo SDK 54**)

> O template inicial vinha com SDK 56, que ainda não está na Play Store. O projeto foi ajustado para SDK 54 para rodar no Expo Go comum. Se precisar de SDK 56, use [expo.dev/go](https://expo.dev/go) ou um development build.

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Copie o arquivo de ambiente:

```bash
copy .env.example .env
```

3. Preencha no `.env`:

```
EXPO_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
```

4. No painel Supabase, execute o SQL em [`supabase/schema.sql`](supabase/schema.sql).

5. Em **Authentication > Providers**, mantenha e-mail/senha habilitado. Para testes locais, desative "Confirm email" se desejar login imediato após cadastro.

6. Inicie o app:

```bash
npm start
```

## Estrutura

- `components/` — componentes reutilizáveis
- `screens/` — telas do app
- `services/` — PokéAPI e Supabase
- `context/` — Auth, favoritos e time
- `routes/` — navegação (Drawer + Stacks)

## Design

Layout baseado no Figma: [AOP2_RafaelChiesquini](https://www.figma.com/design/BPYL474wP1XMCv1cUgFujY/AOP2_RafaelChiesquini)

Documentação completa em [`DOCUMENTACAO.md`](DOCUMENTACAO.md).
