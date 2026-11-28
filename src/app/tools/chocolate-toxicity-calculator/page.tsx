import type { Metadata } from "next";
import Link from "next/link";
import ChocolateCalculator from "@/components/ChocolateCalculator";
import VetDisclaimer from "@/components/VetDisclaimer";

export const metadata: Metadata = {
  title: "Chocolate toxicity calculator for dogs",
  description:
    "My dog ate chocolate: is it dangerous? Enter your dog's weight, the chocolate type and amount to estimate the theobromine dose and risk level, with clear next steps.",
  alternates: { canonical: "/tools/chocolate-toxicity-calculator" },
};

export default function ChocolateCalculatorPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">Chocolate toxicity calculator for dogs</h1>
      <p className="text-muted mb-4">
        Estimate the risk from your dog&apos;s weight, the type of chocolate, and how much went
        missing. The math errs on the cautious side. When in doubt, skip the calculator and call.
      </p>

      <p className="mb-4">
        <Link href="/dog-ate-chocolate">
          Dog just ate chocolate? See the full step-by-step guide
        </Link>{" "}
        for exactly what to do right now.
      </p>

      <ChocolateCalculator />

      <h2 className="h5 mt-5 mb-2">How this works</h2>
      <p className="text-body-secondary">
        Chocolate&apos;s danger comes from theobromine (plus some caffeine), which dogs metabolize
        very slowly. Darker means more theobromine per ounce: cocoa powder and baking chocolate are
        many times stronger than milk chocolate. Mild signs typically start around 20 mg per kg of
        body weight, heart effects around 40, and seizures around 60, which is why the same candy
        bar can be a non-event for a Labrador and an emergency for a Chihuahua.
      </p>
      <p className="text-body-secondary">
        The calculator uses the high end of published theobromine ranges, so it deliberately
        overestimates rather than underestimates. It also cannot know if the wrapper, raisins (
        <Link href="/foods/grapes">also toxic</Link>), or macadamias went along for the ride: tell
        your vet everything that was in reach.
      </p>

      <VetDisclaimer poison />
    </section>
  );
}
