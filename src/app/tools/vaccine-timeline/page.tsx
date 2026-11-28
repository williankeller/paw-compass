import type { Metadata } from "next";
import VaccineTimeline from "@/components/VaccineTimeline";
import VetDisclaimer from "@/components/VetDisclaimer";

export const metadata: Metadata = {
  title: "Puppy and kitten vaccine schedule, personalized",
  description:
    "What shots does my puppy or kitten need, and when? Enter a birthday to see a personalized vaccine timeline based on the standard AAHA/AAFP schedules: DHPP, FVRCP, rabies and more.",
  alternates: { canonical: "/tools/vaccine-timeline" },
};

export default function VaccineTimelinePage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">Vaccine timeline</h1>
      <p className="text-muted mb-4">
        Enter your pet&apos;s birthday and see the typical vaccination schedule mapped to real
        dates. Based on the standard AAHA and AAFP guidelines; your vet tailors the details and
        state law sets rabies timing.
      </p>

      <VaccineTimeline />

      <h2 className="h5 mt-5 mb-2">The short version</h2>
      <p className="text-body-secondary">
        Puppies and kittens get a series of three core vaccine rounds between roughly 6 and 16 weeks
        (DHPP for dogs, FVRCP for cats), because the immunity they drink in with mother&apos;s milk
        fades on its own schedule and the series covers the gap. Rabies arrives around 14-16 weeks
        and is required by law. Boosters land at one year, then settle into an every-1-to-3-year
        rhythm for adult life.
      </p>
      <p className="text-body-secondary mb-0">
        Non-core vaccines (bordetella, leptospirosis, Lyme, FeLV for outdoor cats) depend on
        lifestyle: daycare, hiking, region. That conversation belongs to your vet, who knows what is
        actually circulating locally.
      </p>

      <VetDisclaimer />
    </section>
  );
}
