# Wanderlust

To wander off into binary seas.

## In development.

---

*wndrlst*
## Como adicionar conteúdo

Tudo fica em `app/projects/data.ts`. Cada projeto tem os textos em inglês e, dentro de `pt`, em português. O botão EN | PT no menu troca o idioma e o site lembra a escolha do visitante. Textos fixos das páginas ficam em `app/i18n/dict.ts`.

### Imagens de um projeto

1. Salve as imagens em `public/projects/<slug>/`, por exemplo `public/projects/neos/feed.png`.
2. No projeto em `data.ts`, adicione:

```ts
images: [
  { src: '/projects/neos/feed.png', alt: { en: 'News feed', pt: 'Feed de notícias' } },
  { src: '/projects/neos/charts.png', alt: { en: 'Charts with filters', pt: 'Gráficos com filtros' } },
],
```

A primeira imagem vira a capa do card na página de projetos. Todas aparecem numa galeria na página do projeto, que abre em tela cheia ao clicar.

### Rodar um app dentro do portfólio

Com o app publicado num endereço https (Vercel, Netlify, Hugging Face Spaces, Streamlit Cloud etc.), adicione ao projeto:

```ts
demo: { url: 'https://meu-app.vercel.app', embed: true },
```

- `embed: true`: o app roda dentro da página do projeto, numa janela com botão de tela cheia e um link para abrir em nova aba.
- `embed: false`: aparece só o botão de abrir em nova aba. Use quando o site do app não permite ser embutido (o app fica em branco dentro da janela).

O card do projeto ganha o selo "Demo ao vivo" automaticamente.
