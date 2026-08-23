"use client";

import Image from "next/image";
import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";

type ArtPiece = {
  id: string;
  page: number;
  title: string;
  style: string;
  prompt: string;
  image: string;
  alt: string;
};

const ARTWORKS: ArtPiece[] = [
  {
    id: "neon-alley",
    page: 302,
    title: "Neon alley",
    style: "Cyberpunk",
    prompt: "rainy street, magenta neon, a quiet figure at the end of the alley",
    image: "/art/neon-alley.svg",
    alt: "A rainy cyberpunk alley with cyan and magenta light",
  },
  {
    id: "paper-mountains",
    page: 417,
    title: "Paper mountains",
    style: "Watercolor",
    prompt: "folded paper peaks at dawn, warm sun, layered handmade texture",
    image: "/art/paper-mountains.svg",
    alt: "Folded paper mountains under a warm dawn sky",
  },
  {
    id: "terminal-garden",
    page: 509,
    title: "Terminal garden",
    style: "Pixel",
    prompt: "16-bit plants growing through a shell, phosphor green, patient code",
    image: "/art/terminal-garden.svg",
    alt: "Pixel plants growing through a dark terminal window",
  },
  {
    id: "quiet-harbor",
    page: 624,
    title: "Quiet harbor",
    style: "Oil",
    prompt: "small boats at blue hour, moonlit water, no people in frame",
    image: "/art/quiet-harbor.svg",
    alt: "A small harbor beneath a blue hour moon",
  },
  {
    id: "solar-archive",
    page: 731,
    title: "Solar archive",
    style: "Diagram",
    prompt: "a hand-drawn solar diagram, archival paper, measured orbit marks",
    image: "/art/solar-archive.svg",
    alt: "A catalog of solar diagrams and orbital marks",
  },
  {
    id: "cobalt-bloom",
    page: 808,
    title: "Cobalt bloom",
    style: "Ceramic",
    prompt: "cobalt flower on white ceramic, one yellow center, quiet studio light",
    image: "/art/cobalt-bloom.svg",
    alt: "A cobalt blue bloom painted on a white ceramic field",
  },
];

const FAVORITES_KEY = "ai-art-gallery-favorites-v2";
const FAVORITES_EVENT = "ai-art-gallery-favorites-change";
const DEFAULT_FAVORITES = ["paper-mountains"];

function subscribeToFavorites(onStoreChange: () => void) {
  window.addEventListener(FAVORITES_EVENT, onStoreChange);
  return () => window.removeEventListener(FAVORITES_EVENT, onStoreChange);
}

function getFavoritesSnapshot() {
  return window.localStorage.getItem(FAVORITES_KEY) ?? JSON.stringify(DEFAULT_FAVORITES);
}

function getFavoritesServerSnapshot() {
  return JSON.stringify(DEFAULT_FAVORITES);
}

function parseFavorites(snapshot: string) {
  try {
    const parsed: unknown = JSON.parse(snapshot);
    return Array.isArray(parsed) && parsed.every((value) => typeof value === "string") ? parsed : [];
  } catch {
    return [];
  }
}

function formatPage(page: number) {
  return String(page).padStart(3, "0");
}

export default function Home() {
  const [style, setStyle] = useState("All");
  const [selectedId, setSelectedId] = useState(ARTWORKS[0].id);
  const [pageInput, setPageInput] = useState(formatPage(ARTWORKS[0].page));
  const [pageNotice, setPageNotice] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const favoriteSnapshot = useSyncExternalStore(
    subscribeToFavorites,
    getFavoritesSnapshot,
    getFavoritesServerSnapshot,
  );
  const favoriteIds = useMemo(() => parseFavorites(favoriteSnapshot), [favoriteSnapshot]);
  const styles = useMemo(() => ["All", ...new Set(ARTWORKS.map((piece) => piece.style))], []);
  const filteredPieces = useMemo(
    () => ARTWORKS.filter((piece) => style === "All" || piece.style === style),
    [style],
  );
  const selected = ARTWORKS.find((piece) => piece.id === selectedId) ?? ARTWORKS[0];
  const selectedIndex = ARTWORKS.findIndex((piece) => piece.id === selected.id);
  const isFavorite = favoriteIds.includes(selected.id);

  function selectArtwork(id: string) {
    const next = ARTWORKS.find((piece) => piece.id === id);
    if (!next) return;
    setSelectedId(next.id);
    setPageInput(formatPage(next.page));
    setPageNotice("");
    setShowPrompt(false);
  }

  function selectStyle(nextStyle: string) {
    setStyle(nextStyle);
    const nextPieces = ARTWORKS.filter((piece) => nextStyle === "All" || piece.style === nextStyle);
    if (!nextPieces.some((piece) => piece.id === selected.id)) {
      selectArtwork(nextPieces[0].id);
    }
  }

  function toggleFavorite(id: string) {
    const nextFavorites = favoriteIds.includes(id)
      ? favoriteIds.filter((favoriteId) => favoriteId !== id)
      : [...favoriteIds, id];
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
    window.dispatchEvent(new Event(FAVORITES_EVENT));
  }

  function submitPage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const page = Number.parseInt(pageInput, 10);
    const match = ARTWORKS.find((piece) => piece.page === page);
    if (match) {
      selectArtwork(match.id);
      return;
    }
    setPageNotice("PAGE NOT FOUND — TRY 302, 417, 509, 624, 731 OR 808");
  }

  return (
    <main className="teletext-shell">
      <header className="masthead">
        <div className="masthead__identity">
          <span className="signal-dot" aria-hidden="true" />
          BOOKCHAOWALIT <span className="masthead__slash">/</span> AI ART GALLERY
        </div>
        <div className="masthead__page">P. {formatPage(selected.page)}</div>
      </header>

      <div className="broadcast-line" role="group" aria-label="Gallery status">
        <span className="broadcast-line__label">NOW SHOWING</span>
        <span>{selected.style.toUpperCase()}</span>
        <span className="broadcast-line__live">LOCAL / CURATED / NO BACKEND</span>
      </div>

      <section className="teletext-hero" aria-labelledby="art-title">
        <div className="hero-art">
          <div className="hero-art__screen">
            <Image
              src={selected.image}
              alt={selected.alt}
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 100vw, 68vw"
            />
            <div className="hero-art__page-mark">{formatPage(selected.page)}</div>
            <div className="hero-art__signal">ART SIGNAL / {formatPage(selected.page)}</div>
          </div>
        </div>

        <div className="hero-copy">
          <p className="page-code">PAGE {formatPage(selected.page)} / FRAME {selectedIndex + 1} OF {ARTWORKS.length}</p>
          <h1 id="art-title">{selected.title}</h1>
          <p className="hero-copy__description">
            A local visual study from the gallery archive. Use the page controls to move through the collection.
          </p>

          <div className="hero-copy__meta">
            <span>STYLE</span>
            <strong>{selected.style}</strong>
            <span>FAVORITES</span>
            <strong>{favoriteIds.length}</strong>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className={`control control--cyan ${isFavorite ? "is-active" : ""}`}
              onClick={() => toggleFavorite(selected.id)}
              aria-pressed={isFavorite}
            >
              FAV {isFavorite ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              className={`control control--red ${showPrompt ? "is-active" : ""}`}
              onClick={() => setShowPrompt((visible) => !visible)}
              aria-expanded={showPrompt}
            >
              {showPrompt ? "HIDE PROMPT" : "REVEAL PROMPT"}
            </button>
          </div>

          {showPrompt ? (
            <div className="prompt-panel" aria-live="polite">
              <p className="prompt-panel__label">REVEALED PROMPT</p>
              <p>{selected.prompt}</p>
            </div>
          ) : (
            <p className="hero-copy__hint">REVEAL to inspect the original prompt record.</p>
          )}
        </div>
      </section>

      <section className="control-deck" aria-labelledby="browse-title">
        <div className="section-heading">
          <h2 id="browse-title">Browse the transmission</h2>
          <span>{filteredPieces.length} PAGES ONLINE</span>
        </div>
        <div className="control-deck__row">
          <div className="style-filters" role="group" aria-label="Filter by style">
            {styles.map((filter) => (
              <button
                type="button"
                className={`filter-button ${style === filter ? "is-active" : ""}`}
                key={filter}
                onClick={() => selectStyle(filter)}
                aria-pressed={style === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <form className="page-jump" onSubmit={submitPage}>
            <label htmlFor="page-input">JUMP TO PAGE</label>
            <input
              id="page-input"
              inputMode="numeric"
              maxLength={3}
              value={pageInput}
              onChange={(event) => {
                setPageInput(event.target.value.replace(/\D/g, "").slice(0, 3));
                setPageNotice("");
              }}
              aria-describedby={pageNotice ? "page-notice" : undefined}
            />
            <button type="submit" className="page-jump__submit">GO</button>
          </form>
        </div>
        {pageNotice ? <p className="page-notice" id="page-notice" role="status">{pageNotice}</p> : null}
      </section>

      <section className="gallery-layout" aria-label="Gallery index">
        <aside className="page-index">
          <p className="rail-label">PAGE INDEX</p>
          <p className="rail-title">{style === "All" ? "ALL ART" : style.toUpperCase()}</p>
          <div className="page-index__list">
            {filteredPieces.map((piece) => (
              <button
                type="button"
                key={piece.id}
                className={`page-link ${piece.id === selected.id ? "is-current" : ""}`}
                onClick={() => selectArtwork(piece.id)}
                aria-current={piece.id === selected.id ? "page" : undefined}
              >
                <span>{formatPage(piece.page)}</span>
                <span>{piece.title}</span>
              </button>
            ))}
          </div>
          <p className="page-index__foot">{favoriteIds.length} MARKED FOR RETURN</p>
        </aside>

        <div className="art-grid">
          {filteredPieces.map((piece, index) => (
            <button
              type="button"
              className={`art-index ${index === 0 ? "art-index--lead" : ""} ${piece.id === selected.id ? "is-selected" : ""}`}
              key={piece.id}
              onClick={() => selectArtwork(piece.id)}
              aria-label={`Open page ${piece.page}, ${piece.title}`}
            >
              <span className="art-index__media">
                <Image src={piece.image} alt="" fill unoptimized loading="eager" sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 32vw" />
                <span className="art-index__page">{formatPage(piece.page)}</span>
              </span>
              <span className="art-index__caption">
                <span>
                  <strong>{piece.title}</strong>
                  <small>{piece.style}</small>
                </span>
                <span className="art-index__state">{favoriteIds.includes(piece.id) ? "FAV" : "VIEW"}</span>
              </span>
            </button>
          ))}
        </div>

        <aside className="signal-notes">
          <p className="rail-label">SIGNAL NOTES</p>
          <dl>
            <div><dt>FORMAT</dt><dd>LOCAL WEB DEMO</dd></div>
            <div><dt>ENGINE</dt><dd>NOT CONNECTED</dd></div>
            <div><dt>ARCHIVE</dt><dd>{ARTWORKS.length} PIECES</dd></div>
            <div><dt>STATE</dt><dd>IN BROWSER</dd></div>
          </dl>
          <p className="signal-notes__copy">The gallery is a working study of browsing and curation. No generation claim is made here.</p>
        </aside>
      </section>

      <footer className="teletext-footer">
        <span>BOOKCHAOWALIT / AI ART GALLERY</span>
        <span>PAGE {formatPage(selected.page)}</span>
        <span>END OF TRANSMISSION</span>
      </footer>
    </main>
  );
}
