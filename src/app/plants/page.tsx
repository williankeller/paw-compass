import type { Metadata } from "next";
import Link from "next/link";
import SafetyFinder from "@/components/SafetyFinder";
import VetDisclaimer from "@/components/VetDisclaimer";
import { plantsByRisk } from "@/lib/plants";

export const metadata: Metadata = {
  title: "Toxic and pet-safe plants for dogs and cats",
  description:
    "Check which houseplants and garden plants are dangerous for dogs and cats: lilies, pothos, sago palm, monstera and more, with pet-safe alternatives. Checked against the ASPCA list.",
  alternates: { canonical: "/plants" },
};

export default function PlantsPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">Is that plant safe for your pet?</h1>
      <p className="text-muted mb-3" style={{ maxWidth: "42rem" }}>
        Houseplants and garden plants, rated for dogs and cats against the ASPCA toxic-plant list.
        Conservative by design: when in doubt, we rate stricter.
      </p>
      <p className="plant-lily-warning mb-4">
        <i className="bi bi-exclamation-triangle-fill me-2" aria-hidden="true"></i>
        Cat owners: <Link href="/plants/lilies">lilies</Link> are in a category of their own. Even
        pollen or vase water can cause fatal kidney failure. No lilies in a cat home, ever.
      </p>
      <SafetyFinder
        items={plantsByRisk()}
        hrefBase="/plants"
        placeholder="Search a plant, like pothos or monstera…"
      />
      <VetDisclaimer poison />
    </section>
  );
}
