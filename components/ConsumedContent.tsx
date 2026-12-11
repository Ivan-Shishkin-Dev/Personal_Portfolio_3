"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  consumed,
  categoryOf,
  sourceOf,
  hostOf,
  CATEGORIES,
  type Category,
} from "@/content/consumed";
import { FAVICON_HOSTS } from "@/content/favicons";
import SourceMonogram from "./SourceMonogram";

const ALL = "All";
const FORMAT: Record<Category, string> = {
  Books: "Book", Essays: "Essay", Videos: "Video",
  Podcasts: "Podcast", Papers: "Paper", Other: "Other",
};

// consumed.ts is kept in the order things were added; newest reads first here.
const ENTRIES = consumed.toReversed().map((entry) => {
  const category = categoryOf(entry);
  const source = sourceOf(entry);
  const host = entry.url ? hostOf(entry.url) : "";
  return {
    ...entry,
    category,
    source,
    favicon: FAVICON_HOSTS.has(host) ? `/favicons/${host}.png` : null,
    haystack: `${entry.title} ${entry.author ?? ""} ${source} ${host} ${category}`.toLowerCase(),
  };
});

const PRESENT = CATEGORIES.filter((c) => ENTRIES.some((e) => e.category === c));
const alphabetical = new Intl.Collator("en", { sensitivity: "base", numeric: true });

// The terminal's grep command opens this page with ?q=. Only this part needs Suspense.
function QueryFromUrl({ onQuery }: { onQuery: (q: string) => void }) {
  const q = useSearchParams().get("q");
  useEffect(() => {
    onQuery(q ?? "");
  }, [q, onQuery]);
  return null;
}

function Entry({ entry }: { entry: (typeof ENTRIES)[number] }) {
  const { title, author, source, category, favicon, url } = entry;
  const details = (
    <>
      <span className="source-icon" aria-hidden="true">
        {favicon ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={favicon} alt="" loading="lazy" />
        ) : <SourceMonogram source={source || author || title} />}
      </span>
      <span className="entry-copy">
        <span className="entry-title">{title}</span>
        <span className="entry-byline">
          {author}
          {author && source && author !== source && <span className="byline-dot"> · </span>}
          {source !== author && source}
        </span>
      </span>
      <span className="entry-format">{FORMAT[category]}</span>
      {url && (
        <svg className="entry-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.5 12.5 12 4M4.5 4H12v7.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );

  return (
    <li data-category={category}>
      {url ? (
        <a className="consumed-item" href={url} target="_blank" rel="noopener noreferrer">{details}</a>
      ) : <div className="consumed-item">{details}</div>}
    </li>
  );
}

export default function ConsumedContent() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(ALL);
  const [sort, setSort] = useState("newest");

  const matchesQuery = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? ENTRIES.filter((e) => e.haystack.includes(needle)) : ENTRIES;
  }, [query]);

  const counts = useMemo(() => {
    const map = new Map<string, number>([[ALL, matchesQuery.length]]);
    for (const e of matchesQuery) {
      map.set(e.category, (map.get(e.category) ?? 0) + 1);
    }
    return map;
  }, [matchesQuery]);

  const results = useMemo(() => {
    const items = category === ALL ? matchesQuery : matchesQuery.filter((e) => e.category === category);
    if (sort === "oldest") return items.toReversed();
    if (sort === "title") return items.toSorted((a, b) => alphabetical.compare(a.title, b.title));
    if (sort === "author") return items.toSorted((a, b) => alphabetical.compare(a.author ?? a.source, b.author ?? b.source));
    return items;
  }, [matchesQuery, category, sort]);

  const toggle = (name: string) => setCategory(name === category ? ALL : name);
  const reset = () => {
    setQuery("");
    setCategory(ALL);
  };

  return (
    <>
      <Suspense fallback={null}>
        <QueryFromUrl onQuery={setQuery} />
      </Suspense>
      <div className="consumed-tools">
        <div className="consumed-search">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.75" />
            <path d="m13 13 4.5 4.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, or source"
            aria-label="Search consumed content"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <div className="consumed-diet" role="group" aria-label="Share of each medium">
          {PRESENT.filter((name) => counts.get(name)).map((name) => (
            <button
              key={name}
              type="button"
              data-category={name}
              style={{ flexGrow: counts.get(name) }}
              title={`${name}: ${counts.get(name)}`}
              aria-label={`${name}: ${counts.get(name)}`}
              aria-pressed={name === category}
              onClick={() => toggle(name)}
            />
          ))}
        </div>
        <div className="consumed-filters" role="group" aria-label="Filter by format">
          {[ALL, ...PRESENT].map((name) => {
            const count = counts.get(name) ?? 0;
            return (
              <button
                key={name}
                type="button"
                data-category={name}
                aria-pressed={name === category}
                disabled={count === 0 && name !== category}
                onClick={() => toggle(name)}
              >
                {name}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="consumed-results">
        <span role="status">{results.length} {results.length === 1 ? "item" : "items"}</span>
        {(query || category !== ALL) && <button type="button" onClick={reset}>Clear filters</button>}
        <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="title">Title A–Z</option>
          <option value="author">Author A–Z</option>
        </select>
      </div>
      {results.length === 0 ? (
        <p className="consumed-empty">No matches. Try a different search or clear the filters.</p>
      ) : (
        <ol className="consumed-list">
          {results.map((entry) => <Entry key={entry.url ?? entry.title} entry={entry} />)}
        </ol>
      )}
    </>
  );
}
