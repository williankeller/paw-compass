import type { Metadata } from "next";
import PortionCalculator from "@/components/PortionCalculator";
import VetDisclaimer from "@/components/VetDisclaimer";

export const metadata: Metadata = {
  title: "Dog and cat food portion calculator",
  description:
    "How much should my dog or cat eat per day? Calculate daily calories with the standard veterinary formula (RER x life stage) and convert to cups of your food.",
  alternates: { canonical: "/tools/food-portion-calculator" },
};

export default function PortionCalculatorPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">How much should your pet eat?</h1>
      <p className="text-muted mb-4">
        A starting point using the standard veterinary formula, not the generous numbers on the food
        bag. Adjust from here based on body condition, and let your vet run any weight-loss plan.
      </p>

      <PortionCalculator />

      <h2 className="h5 mt-5 mb-2">How this works</h2>
      <p className="text-body-secondary">
        The calculation starts with resting energy requirement, RER = 70 x (weight in kg)^0.75,
        which is what a pet burns doing nothing. That gets multiplied by a life-stage factor: a
        neutered adult dog needs about 1.6x RER, a growing puppy up to 3x, a cat on a diet as little
        as 0.8x. Food bags tend to recommend more than this: they are written for the most active
        pets (and for selling food).
      </p>
      <p className="text-body-secondary mb-0">
        Treats count too: keep them under 10% of daily calories. The honest check is body condition,
        not the bowl: you should feel ribs easily but not see them, and see a waist from above. Your
        vet can show you in thirty seconds.
      </p>

      <VetDisclaimer />
    </section>
  );
}
