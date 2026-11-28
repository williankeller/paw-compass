import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ChecklistView from "@/components/ChecklistView";
import GearCallout from "@/components/GearCallout";
import VetDisclaimer from "@/components/VetDisclaimer";
import { notFound } from "next/navigation";
import { getChecklist } from "@/lib/checklists";

export const metadata: Metadata = {
  title: "New kitten checklist: gear, first week, first months",
  description:
    "An interactive new kitten checklist: litter box setup, what to buy, the first vet visit, vaccines and play routines. Progress saves in your browser.",
  alternates: { canonical: "/guides/new-kitten-checklist" },
};

export default function NewKittenChecklistPage() {
  const checklist = getChecklist("new-kitten");
  if (!checklist) notFound();

  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: "New kitten checklist" },
        ]}
      />
      <h1 className="mb-2">{checklist.title}</h1>
      <p className="text-muted mb-4">{checklist.intro}</p>
      <GearCallout href="/gear/kitten-essentials">
        Working through the gear? See our kitten essentials picks, with the reason behind each one.
      </GearCallout>
      <ChecklistView checklist={checklist} />
      <VetDisclaimer />
    </section>
  );
}
