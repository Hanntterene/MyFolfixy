# MyFolfixy

Portfólio estático em React para uma artista furry. Inclui Home, Gallery, About
e uma seção Commission com cartões de exemplo.

## Personalizar

- Altere `artistName` em `src/App.jsx` para atualizar o nome exibido.
- Coloque as artes da galeria diretamente em `src/gallery/`. Arquivos PNG,
  JPG/JPEG, WebP, GIF, AVIF e SVG são exibidos automaticamente, em ordem
  alfabética, numa grade de três colunas. O nome do arquivo é usado como texto
  alternativo.
- Coloque a imagem do OC em `src/about/` para ela aparecer na seção About.
- Edite o texto de apresentação diretamente em `src/App.jsx`.
- As opções de Commission ficam no array `commissions` em `src/App.jsx`.
  Duplique um item para adicionar quantas opções quiser; cada item aceita nome,
  descrição, preço e um caminho de imagem opcional.
- O botão de contato abre o Discord. Troque `discordProfileUrl` em
  `src/App.jsx` pela URL do perfil da artista, por exemplo
  `https://discord.com/users/ID_DO_USUARIO`.
- Troque `--hero-image` em `src/styles.css` por
  `url("/images/artist-background.jpg")` e coloque a imagem em `public/images`
  para usar uma arte própria como fundo. Sem imagem, a home usa um céu abstrato.
- Atualize os endereços dos links sociais em `src/App.jsx`.

## Executar localmente

```bash
npm install
npm run dev
```

## Gerar build

```bash
npm run build
```

## Publicar no GitHub Pages

O workflow em `.github/workflows/deploy.yml` compila o site e publica o conteúdo
de `dist` automaticamente a cada push para `main`. Em **Settings > Pages**,
selecione **GitHub Actions** como origem de publicação.
