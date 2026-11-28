"use client";

import { useEffect, useMemo, useState } from "react";
import type { Checklist } from "@/lib/checklists";
import { fmt } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";

function storageKey(slug: string) {
  return `pawcompass:checklist:${slug}`;
}

export default function ChecklistView({ checklist }: { checklist: Checklist }) {
  const { t } = useI18n();
  const [checked, setChecked] = useState<Set<string> | null>(null);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey(checklist.slug)) || "[]");
      // localStorage is only available after mount (reading it during render breaks hydration).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChecked(new Set(Array.isArray(raw) ? raw.filter((x) => typeof x === "string") : []));
    } catch {
      setChecked(new Set());
    }
  }, [checklist.slug]);

  const total = useMemo(
    () => checklist.sections.reduce((n, s) => n + s.items.length, 0),
    [checklist],
  );

  if (checked === null) return null;

  function toggle(id: string) {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setChecked(next);
    try {
      localStorage.setItem(storageKey(checklist.slug), JSON.stringify([...next]));
    } catch {
      // storage unavailable: checklist still works, just does not persist
    }
  }

  const done = checked.size;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <>
      <div
        className="checklist-progress mb-4"
        role="progressbar"
        aria-valuenow={done}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={t.checklist.progressLabel}
      >
        <div className="d-flex justify-content-between align-items-baseline mb-1">
          <span className="fw-semibold">{fmt(t.checklist.progress, { done, total })}</span>
          <span className="text-muted small">{pct}%</span>
        </div>
        <div className="checklist-progress__track">
          <div className="checklist-progress__fill" style={{ width: `${pct}%` }}></div>
        </div>
      </div>

      {checklist.sections.map((section) => (
        <section key={section.id} className="mb-4">
          <h2 className="h5 mb-3">{section.title}</h2>
          <ul className="checklist-items list-unstyled mb-0">
            {section.items.map((item) => {
              const isDone = checked.has(item.id);
              const inputId = `chk-${checklist.slug}-${item.id}`;
              return (
                <li
                  key={item.id}
                  className={`checklist-item${isDone ? " checklist-item--done" : ""}`}
                >
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={inputId}
                      checked={isDone}
                      onChange={() => toggle(item.id)}
                    />
                    <label className="form-check-label" htmlFor={inputId}>
                      {item.label}
                    </label>
                  </div>
                  {item.note && <p className="checklist-item__note mb-0">{item.note}</p>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
