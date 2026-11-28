import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pet guides & tools",
  description:
    "Free pet care tools and answers: food and plant safety for dogs and cats, chocolate toxicity and portion calculators, vaccine timelines, new-pet checklists and pet profiles.",
  alternates: { canonical: "/guides" },
};

const ITEMS = [
  {
    href: "/foods",
    icon: "bi-egg-fried",
    color: "danger",
    title: "Can my pet eat that?",
    text: "Food-by-food safety verdicts for dogs and cats, checked against veterinary sources.",
  },
  {
    href: "/plants",
    icon: "bi-flower1",
    color: "success",
    title: "Toxic plants lookup",
    text: "Houseplants and garden plants rated for dogs and cats, with pet-safe picks.",
  },
  {
    href: "/tools/chocolate-toxicity-calculator",
    icon: "bi-exclamation-octagon",
    color: "danger",
    title: "Chocolate toxicity calculator",
    text: "Dog ate chocolate? Estimate the risk from weight, type and amount, with next steps.",
  },
  {
    href: "/tools/pet-age-calculator",
    icon: "bi-calendar-heart",
    color: "purple",
    title: "Pet age calculator",
    text: "Convert dog and cat years to human years, adjusted for size, with life stages.",
  },
  {
    href: "/tools/food-portion-calculator",
    icon: "bi-cup-hot",
    color: "orange",
    title: "Food portion calculator",
    text: "Daily calories from the standard veterinary formula, converted to cups of your food.",
  },
  {
    href: "/tools/vaccine-timeline",
    icon: "bi-shield-plus",
    color: "primary",
    title: "Vaccine timeline",
    text: "Enter a birthday and see the puppy or kitten shot schedule mapped to real dates.",
  },
  {
    href: "/guides/new-puppy-checklist",
    icon: "bi-check2-square",
    color: "purple",
    title: "New puppy checklist",
    text: "Gear, first week, vaccines and socialization, with progress saved in your browser.",
  },
  {
    href: "/guides/new-kitten-checklist",
    icon: "bi-check2-circle",
    color: "pink",
    title: "New kitten checklist",
    text: "Litter setup, first vet visit and play routines, with progress saved in your browser.",
  },
  {
    href: "/gear",
    icon: "bi-bag-heart",
    color: "success",
    title: "Gear picks",
    text: "What to get for a new dog or cat, from crates to bowls, with the reason each pick earns its place.",
  },
  {
    href: "/my-pets",
    icon: "bi-heart",
    color: "pink",
    title: "My pets",
    text: "Save your companions in this browser: track their age and personalize the tools.",
  },
] as const;

export default function GuidesPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">Guides & tools</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "40rem" }}>
        Quick answers to the questions every pet owner googles at some point, written to stay true
        and checked against veterinary sources.
      </p>
      <div className="row g-3">
        {ITEMS.map((item) => (
          <div className="col-12 col-sm-6 col-lg-4 d-flex" key={item.href}>
            <Link href={item.href} className="guide-card">
              <span className={`guide-card__icon text-${item.color}`}>
                <i className={`bi ${item.icon}`} aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{item.title}</span>
              <span className="guide-card__text">{item.text}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
