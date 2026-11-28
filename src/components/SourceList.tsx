import type { Source } from "@/lib/content/schemas";

/** Per-entry citations from content/<collection>/<slug>/entry.json. */
export default function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;
  return (
    <ul className="text-muted small mt-2 mb-0">
      {sources.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            {s.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
