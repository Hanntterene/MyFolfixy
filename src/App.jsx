import React from "react";

const artistName = "MyFolfixy";
const telegramProfileUrl = "https://t.me/MyFolfixy";
const instagramProfileUrl = "https://www.instagram.com/myfolfixy/";
const discordProfileUrl = "https://discordapp.com/users/662503994027016262";
const commissionCategories = [
  {
    title: "Tipo de arte",
    items: [
      { name: "Head simétrica", price: "R$ 20" },
      { name: "Icon / head", price: "R$ 25" },
      { name: "Halfbody", price: "R$ 40" },
      { name: "Fullbody", price: "R$ 50" },
    ],
  },
  {
    title: "Acabamento",
    items: [
      { name: "Flat", price: "Grátis" },
      { name: "Render simples", price: "+ R$ 10" },
      { name: "Render detalhada", price: "+ R$ 15" },
    ],
  },
  {
    title: "Cenário",
    items: [
      { name: "Flat ou poucos detalhes", price: "Grátis" },
      { name: "Cenário simples", price: "+ R$ 10" },
      { name: "Cenário muito detalhado", price: "+ R$ 25" },
    ],
  },
  {
    title: "Adicionais",
    items: [
      {
        name: "Personagem extra em Halfbody (a partir do 3º)",
        price: "+ R$ 15 cada",
      },
      {
        name: "Personagem extra em Fullbody (a partir do 3º)",
        price: "+ R$ 20 cada",
      },
      { name: "Versão NSFW", price: "+25% do total" },
    ],
  },
  {
    title: "Ref sheet e stickers",
    items: [
      { name: "Ref sheet simples", price: "R$ 120" },
      { name: "Ref sheet intermediária", price: "R$ 135" },
      { name: "Ref sheet detalhada", price: "R$ 190" },
      { name: "Sticker para Telegram", price: "R$ 15" },
    ],
  },
];
const galleryAssets = import.meta.glob(
  "./gallery/*.{avif,AVIF,gif,GIF,jpeg,JPEG,jpg,JPG,png,PNG,svg,SVG,webp,WEBP}",
  { eager: true, import: "default", query: "?url" },
);
const galleryImages = Object.entries(galleryAssets)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([, src], index) => ({
    src,
    alt: `Ilustração furry da galeria ${index + 1}`,
  }));
function getGalleryLayout(aspectRatio) {
  if (aspectRatio >= 2.25) return "panorama";
  if (aspectRatio >= 1.45) return "wide";
  if (aspectRatio <= 0.65) return "tall";
  if (aspectRatio <= 1.15) return "square";
  return "landscape";
}

const aboutAssets = import.meta.glob(
  "./about/*.{avif,AVIF,gif,GIF,jpeg,JPEG,jpg,JPG,png,PNG,svg,SVG,webp,WEBP}",
  { eager: true, import: "default", query: "?url" },
);
const aboutImage = Object.entries(aboutAssets).sort(
  ([firstPath], [secondPath]) => firstPath.localeCompare(secondPath),
)[0]?.[1];

function PawPrint({ className }) {
  return (
    <svg
      className={`paw-print ${className}`}
      viewBox="0 0 80 80"
      aria-hidden="true"
    >
      <ellipse cx="39" cy="52" rx="18" ry="14" />
      <ellipse cx="17" cy="34" rx="8" ry="11" transform="rotate(-25 17 34)" />
      <ellipse cx="34" cy="23" rx="8" ry="11" transform="rotate(-8 34 23)" />
      <ellipse cx="51" cy="24" rx="8" ry="11" transform="rotate(10 51 24)" />
      <ellipse cx="66" cy="37" rx="8" ry="11" transform="rotate(27 66 37)" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="icon-fill" cx="17.5" cy="6.8" r="1" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21 3-7.4 18-3.8-7.8L2 9.4 21 3Z" />
      <path d="m9.8 13.2 4.7-4.7" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.5 6.5a14 14 0 0 1 9 0l2 2c1.2 2.2 1.8 4.7 1.7 7.3-1.4 1.2-2.9 2-4.5 2.5l-1-1.5M9.3 16.8l-1 1.5c-1.6-.5-3.1-1.3-4.5-2.5-.1-2.6.5-5.1 1.7-7.3l2-2M8.5 11h3M10 9.5v3M15.5 10.5h.01M17.5 12.5h.01" />
    </svg>
  );
}

function App() {
  const [galleryLayouts, setGalleryLayouts] = React.useState({});
  const [visibleGalleryCount, setVisibleGalleryCount] = React.useState(3);
  const visibleGalleryImages = galleryImages.slice(0, visibleGalleryCount);
  const allGalleryImagesVisible = visibleGalleryCount >= galleryImages.length;

  return (
    <main className="portfolio-page">
      <section className="home-hero" id="home">
        <div className="cloud-haze" aria-hidden="true" />
        <div className="meadow" aria-hidden="true" />

        <PawPrint className="paw-one" />
        <PawPrint className="paw-two" />
        <PawPrint className="paw-three" />
        <PawPrint className="paw-four" />

        <header className="site-header">
          <a
            className="artist-mark"
            href="#home"
            aria-label={`${artistName} - Início`}
          >
            <PawPrint className="mark-paw" />
            <span>{artistName}</span>
          </a>
          <nav className="main-nav" aria-label="Navegação principal">
            <a className="current" href="#home" aria-current="page">
              Início
            </a>
            <a href="#gallery">Galeria</a>
            <a href="#about">Sobre</a>
            <a href="#commission">Comissões</a>
          </nav>
        </header>

        <div className="hero-content" aria-labelledby="artist-title">
          <h1 id="artist-title">{artistName}</h1>
          <p className="artist-role">
            Artista digital <span aria-hidden="true">✦</span> arte furry
          </p>

          <div className="social-links" aria-label="Redes sociais da artista">
            <a
              href={instagramProfileUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href={telegramProfileUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              <TelegramIcon />
            </a>
            <a
              href={discordProfileUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Discord"
            >
              <DiscordIcon />
            </a>
          </div>
        </div>

        <p className="bottom-note">
          Site feito por Hanntterene
          <span aria-hidden="true"> · </span>
          <a
            href="https://github.com/Hanntterene"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <span aria-hidden="true"> ♡</span>
        </p>
      </section>

      <section
        className="portfolio-section gallery-section"
        id="gallery"
        aria-labelledby="gallery-title"
      >
        <div className="section-intro">
          <p className="section-kicker">uma coleção de pequenos universos</p>
          <h2 id="gallery-title">Galeria</h2>
          <p>
            Personagens, histórias e momentos especiais ganhando vida — sem pelo
            fora do lugar (quase).
          </p>
        </div>

        {galleryImages.length > 0 ? (
          <>
            <div className="gallery-grid" id="gallery-grid">
              {visibleGalleryImages.map((image) => {
                const layout = galleryLayouts[image.src] || "landscape";

                return (
                  <figure
                    className={`gallery-item gallery-item--${layout}`}
                    key={image.src}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      onLoad={(event) => {
                        const { naturalWidth, naturalHeight } = event.currentTarget;
                        const nextLayout = getGalleryLayout(naturalWidth / naturalHeight);
                        setGalleryLayouts((currentLayouts) =>
                          currentLayouts[image.src] === nextLayout
                            ? currentLayouts
                            : { ...currentLayouts, [image.src]: nextLayout },
                        );
                      }}
                    />
                  </figure>
                );
              })}
            </div>
            {galleryImages.length > 3 && (
              <button
                className="gallery-more-button"
                type="button"
                aria-controls="gallery-grid"
                aria-expanded={visibleGalleryCount > 3}
                onClick={() => {
                  if (allGalleryImagesVisible) {
                    setVisibleGalleryCount(3);
                    return;
                  }

                  setVisibleGalleryCount((currentCount) =>
                    Math.min(currentCount + 6, galleryImages.length),
                  );
                }}
              >
                {allGalleryImagesVisible ? "Ver menos" : "Ver mais"}
              </button>
            )}
          </>
        ) : (
          <div className="gallery-empty">
            <PawPrint className="gallery-empty-paw" />
            <p>Suas artes vão aparecer aqui.</p>
            <span>
              Adicione imagens à pasta <code>src/gallery</code> para montar sua
              galeria.
            </span>
          </div>
        )}
      </section>

      <section
        className="portfolio-section about-section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="about-art">
          {aboutImage ? (
            <img
              src={aboutImage}
              alt={`Arte de personagem original por ${artistName}`}
              loading="lazy"
            />
          ) : (
            <div className="about-placeholder">
              <PawPrint className="about-placeholder-paw" />
              <span>A arte do seu personagem vai aqui</span>
            </div>
          )}
        </div>
        <div className="about-copy">
          <p className="section-kicker">quem está por trás dos pixels</p>
          <h2 id="about-title">Um pouquinho sobre mim</h2>
          <p>
            Oi! Eu sou {artistName}, artista digital apaixonada por dar vida a
            personagens furry cheios de expressão, personalidade e histórias.
            Prometo: os únicos pelos arrepiados são os do desenho!
          </p>
          <p>
            Quando não estou desenhando, busco inspiração em jogos, música e nos
            personagens incríveis que vocês criam.
          </p>
          <p className="about-signoff">
            Obrigada pela visita! <span aria-hidden="true">♡</span>
          </p>
        </div>
      </section>

      <section
        className="portfolio-section commission-section"
        id="commission"
        aria-labelledby="commission-title"
      >
        <div className="section-intro">
          <p className="section-kicker">vamos tirar essa ideia da toca?</p>
          <h2 id="commission-title">Comissões</h2>
          <p>
            Confira os valores base e os adicionais para personalizar sua
            comissão.
          </p>
        </div>

        <div className="commission-grid">
          {commissionCategories.map((category) => (
            <article className="commission-category" key={category.title}>
              <h3>{category.title}</h3>
              <table
                className="commission-table"
                aria-label={`Preços: ${category.title}`}
              >
                <thead>
                  <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Preço</th>
                  </tr>
                </thead>
                <tbody>
                  {category.items.map((item) => (
                    <tr key={item.name}>
                      <th scope="row">{item.name}</th>
                      <td>{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          ))}
        </div>

        <div className="commission-contact">
          <div>
            <p className="section-kicker">já tem uma ideia em mente?</p>
            <h3>Vamos conversar!</h3>
          </div>
          <a
            className="discord-button"
            href={telegramProfileUrl}
            target="_blank"
            rel="noreferrer"
          >
            Fale comigo no Telegram <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}

export default App;
