import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getChecklist } from "@/lib/checklists";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import Breadcrumbs from "./Breadcrumbs";
import ChecklistView from "./ChecklistView";
import GearCallout from "./GearCallout";
import VetDisclaimer from "./VetDisclaimer";

const PAGES = {
  puppy: {
    slug: "new-puppy",
    path: "/guides/new-puppy-checklist",
    gearHref: "/gear/puppy-essentials",
  },
  kitten: {
    slug: "new-kitten",
    path: "/guides/new-kitten-checklist",
    gearHref: "/gear/kitten-essentials",
  },
} as const;

type Kind = keyof typeof PAGES;

export async function checklistMetadata(kind: Kind): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const copy = t.checklistPages[kind];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    ...localeAlternates(locale, PAGES[kind].path),
  };
}

/** A new-pet checklist page (puppy or kitten). */
export default async function ChecklistPage({ kind }: { kind: Kind }) {
  const { locale, t } = await getI18n();
  const page = PAGES[kind];
  const copy = t.checklistPages[kind];
  const checklist = getChecklist(page.slug, locale);
  if (!checklist) notFound();

  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <Breadcrumbs
        items={[
          { label: t.common.home, href: "/" },
          { label: t.guides.breadcrumb, href: "/guides" },
          { label: copy.breadcrumb },
        ]}
      />
      <h1 className="mb-2">{checklist.title}</h1>
      <p className="text-muted mb-4">{checklist.intro}</p>
      <GearCallout href={page.gearHref}>{copy.gearCallout}</GearCallout>
      <ChecklistView checklist={checklist} />
      <VetDisclaimer />
    </section>
  );
}
