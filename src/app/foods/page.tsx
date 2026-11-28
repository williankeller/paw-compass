import type { Metadata } from "next";
import SafetyFinder from "@/components/SafetyFinder";
import VetDisclaimer from "@/components/VetDisclaimer";
import { foodsByRisk } from "@/lib/foods";

export const metadata: Metadata = {
  title: "Can my pet eat that? Food safety for dogs and cats",
  description:
    "Search which human foods are safe, risky, or dangerous for dogs and cats: chocolate, grapes, cheese, peanut butter and more, checked against veterinary sources.",
  alternates: { canonical: "/foods" },
};

export default function FoodsPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">Can my pet eat that?</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "42rem" }}>
        Food-by-food verdicts for dogs and cats, kept deliberately conservative and checked against
        the ASPCA, the Merck Veterinary Manual, and Pet Poison Helpline guidance.
      </p>
      <SafetyFinder
        items={foodsByRisk()}
        hrefBase="/foods"
        placeholder="Search a food, like chocolate or watermelon…"
      />
      <VetDisclaimer poison />
    </section>
  );
}
