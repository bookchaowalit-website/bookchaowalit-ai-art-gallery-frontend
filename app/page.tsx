"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";

function Shell({
  title,
  subtitle,
  badge = "Portfolio demo · local-only",
  children,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-8">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{badge}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">{subtitle}</p>
        </header>
        {children}
        <footer className="mt-10 border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800">
          Honest demo: no multi-tenant backend. State (if any) stays in this browser.
        </footer>
      </div>
    </div>
  );
}

function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition disabled:opacity-50 " +
    className;
  const styles =
    variant === "primary"
      ? "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900"
      : variant === "secondary"
        ? "bg-white text-zinc-900 ring-1 ring-zinc-200 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-700"
        : variant === "danger"
          ? "bg-red-600 text-white hover:bg-red-500"
          : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900";
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}

const inputClass =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none ring-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950";

function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value, ready]);
  return [value, setValue] as const;
}

function uid() {
  return crypto.randomUUID();
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}


type Art = { id: string; title: string; style: string; prompt: string; fav: boolean };
export default function Home() {
  const [items, setItems] = useLocalStorage<Art[]>("ai-art-gallery-v1", [
    { id: "1", title: "Neon alley", style: "Cyberpunk", prompt: "rainy street, magenta neon", fav: false },
    { id: "2", title: "Paper mountains", style: "Watercolor", prompt: "origami peaks at dawn", fav: true },
    { id: "3", title: "Terminal garden", style: "Pixel", prompt: "16-bit plants in a shell", fav: false },
    { id: "4", title: "Quiet harbor", style: "Oil", prompt: "boats, blue hour", fav: false },
  ]);
  const [style, setStyle] = useState("All");
  const styles = ["All", ...Array.from(new Set(items.map((i) => i.style)))];
  const list = items.filter((i) => style === "All" || i.style === style);
  return (
    <Shell title="AI Art Gallery" subtitle="Showcase gallery for generated pieces. Favorites stay in localStorage.">
      <div className="mb-4 flex flex-wrap gap-2">
        {styles.map((s) => (
          <Button key={s} variant={style === s ? "primary" : "secondary"} onClick={() => setStyle(s)}>{s}</Button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((i) => (
          <article key={i.id} className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex aspect-square items-center justify-center bg-gradient-to-br from-violet-200 to-fuchsia-200 text-5xl dark:from-violet-950 dark:to-fuchsia-950">🎨</div>
            <div className="p-3">
              <h2 className="font-medium">{i.title}</h2>
              <p className="text-xs text-zinc-500">{i.style}</p>
              <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">{i.prompt}</p>
              <Button className="mt-2" variant="ghost" onClick={() => setItems((p) => p.map((x) => x.id === i.id ? { ...x, fav: !x.fav } : x))}>
                {i.fav ? "★ Favorited" : "☆ Favorite"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}
