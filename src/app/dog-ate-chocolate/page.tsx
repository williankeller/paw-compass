import type { Metadata } from "next";
import Link from "next/link";
import ChocolateCalculator from "@/components/ChocolateCalculator";
import JsonLd from "@/components/JsonLd";
import VetDisclaimer from "@/components/VetDisclaimer";
import { POISON_HOTLINES, telHref as tel } from "@/lib/hotlines";

export const metadata: Metadata = {
  title: "My dog ate chocolate: what to do right now",
  description:
    "Dog ate chocolate? Here is exactly what to do, how much is dangerous by your dog's weight, the signs to watch for, and when it is an emergency. Free risk calculator included.",
  alternates: { canonical: "/dog-ate-chocolate" },
};

const FAQ = [
  {
    q: "How much chocolate is toxic to a dog?",
    a: "It depends on the dog's weight and the type of chocolate. Darker chocolate is far more dangerous: baking chocolate and cocoa powder contain many times more theobromine than milk chocolate. As a rough guide, problems can start around 20 mg of theobromine per kg of body weight, so a small dog can be affected by an amount a large dog would shrug off. Use the calculator above with your dog's weight for an estimate.",
  },
  {
    q: "What are the symptoms of chocolate poisoning in dogs?",
    a: "Early signs are vomiting, diarrhea, restlessness and increased thirst. As the dose rises you may see a racing heart, panting, tremors, and in severe cases seizures. Signs usually appear within 6 to 12 hours and can last for days because dogs clear theobromine slowly.",
  },
  {
    q: "How long after eating chocolate will a dog show symptoms?",
    a: "Usually within 6 to 12 hours, though it can be sooner with a large dose. Do not wait for symptoms to appear before acting: treatment is most effective when started early, ideally before signs develop.",
  },
  {
    q: "What should I do if my dog ate chocolate?",
    a: "Note the type of chocolate, roughly how much, and when. Estimate the risk with the calculator, then call your vet or a poison hotline. Do not try to make your dog vomit unless a vet tells you to. Keep the wrapper: raisins, macadamia nuts and xylitol are sometimes in the same product and are also toxic.",
  },
  {
    q: "Can a dog die from eating chocolate?",
    a: "Yes, in severe cases, particularly with dark or baking chocolate and small dogs, chocolate poisoning can be fatal through heart rhythm disturbances or seizures. Most dogs recover well when treated promptly, which is why acting early matters so much.",
  },
];

export default function DogAteChocolatePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "46rem" }}>
        <h1 className="mb-2">My dog ate chocolate: what to do right now</h1>
        <p className="lead">
          First, stay calm. Whether this is serious depends on your dog&apos;s size, the type of
          chocolate, and how much they ate. Here is how to find out fast and what to do next.
        </p>

        <div className="emergency-strip">
          <p className="mb-1 fw-semibold">
            <i className="bi bi-telephone-fill me-2" aria-hidden="true"></i>
            If your dog is unwell right now, call:
          </p>
          <ul className="mb-0">
            <li>Your vet, or your nearest emergency vet clinic</li>
            <li>
              {POISON_HOTLINES.aspca.name}:{" "}
              <a href={tel(POISON_HOTLINES.aspca.phone)}>{POISON_HOTLINES.aspca.phone}</a>
            </li>
            <li>
              {POISON_HOTLINES.pph.name}:{" "}
              <a href={tel(POISON_HOTLINES.pph.phone)}>{POISON_HOTLINES.pph.phone}</a>
            </li>
          </ul>
        </div>

        <h2 className="h4 mt-5 mb-2">Do this now, in order</h2>
        <ol className="steps-list">
          <li>
            <strong>Take the chocolate away</strong> and check what else was in reach. Keep the
            wrapper.
          </li>
          <li>
            <strong>Note three things:</strong> the type of chocolate (milk, dark, baking, cocoa
            powder), roughly how much, and what time.
          </li>
          <li>
            <strong>Estimate the risk</strong> with the calculator below.
          </li>
          <li>
            <strong>Call your vet or a poison hotline</strong> if the result is anything above
            minimal, if the amount is unknown, or if there were other ingredients like raisins or
            xylitol.
          </li>
          <li>
            <strong>Do not induce vomiting</strong> unless a vet tells you to. The wrong timing or
            the wrong dog can make things worse.
          </li>
        </ol>

        <h2 className="h4 mt-5 mb-3">Estimate the risk</h2>
        <ChocolateCalculator />

        <h2 className="h4 mt-5 mb-2">Why chocolate is dangerous for dogs</h2>
        <p className="text-body-secondary">
          Chocolate contains theobromine and caffeine, stimulants that dogs break down far more
          slowly than people do. The darker the chocolate, the more theobromine per ounce, so cocoa
          powder and baking chocolate are the most dangerous, and white chocolate the least. Because
          the dose is what matters, the same candy bar can be harmless for a large dog and an
          emergency for a small one.
        </p>

        <h2 className="h4 mt-5 mb-2">Signs to watch for</h2>
        <ul>
          <li>Vomiting, diarrhea, increased thirst</li>
          <li>Restlessness, panting, a racing or irregular heartbeat</li>
          <li>Muscle tremors</li>
          <li>Seizures (severe cases)</li>
        </ul>
        <p className="text-body-secondary">
          Signs usually show within 6 to 12 hours and can last a couple of days. Do not wait for
          them to appear: early treatment works best.
        </p>

        <h2 className="h4 mt-5 mb-3">Common questions</h2>
        <div className="faq-list">
          {FAQ.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p className="mb-0 mt-2 text-body-secondary">{item.a}</p>
            </details>
          ))}
        </div>

        <p className="text-muted small mt-4 mb-0">
          Sources: ASPCA Animal Poison Control, Merck Veterinary Manual, Pet Poison Helpline.
          Related: <Link href="/foods/chocolate">is chocolate safe for pets?</Link> and{" "}
          <Link href="/foods">other foods dogs and cats should avoid</Link>.
        </p>

        <VetDisclaimer poison />
      </section>
    </>
  );
}
