import type { Metadata } from "next";
import Link from "next/link";
import PetAgeCalculator from "@/components/PetAgeCalculator";
import VetDisclaimer from "@/components/VetDisclaimer";

export const metadata: Metadata = {
  title: "Pet age calculator: dog and cat years to human years",
  description:
    "Convert your dog's or cat's age to human years with a size-adjusted veterinary formula, and see their life stage from puppy or kitten to senior.",
  alternates: { canonical: "/tools/pet-age-calculator" },
};

export default function PetAgeCalculatorPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">Pet age calculator</h1>
      <p className="text-muted mb-4">
        The old rule of one dog year equals seven human years is off: pets mature fast early, then
        age at a steadier pace that depends on size. This calculator uses the standard veterinary
        approximation.
      </p>

      <PetAgeCalculator />

      <h2 className="h5 mt-5 mb-2">How it works</h2>
      <p className="text-body-secondary">
        The first year of a dog&apos;s or cat&apos;s life is roughly equivalent to 15 human years
        and the second adds about 9 more. After that, each year counts for about 4 human years in
        cats and small dogs, up to about 6 in giant breeds, which is why big dogs reach their senior
        years sooner. It is an estimate for healthy pets, not a diagnosis.
      </p>
      <p className="text-body-secondary mb-0">
        Want to track this automatically? <Link href="/my-pets">Save your pet</Link> with a birthday
        and we will keep their age up to date.
      </p>

      <VetDisclaimer />
    </section>
  );
}
