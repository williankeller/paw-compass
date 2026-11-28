import Link from "@/components/LocaleLink";

// Inline callout that links a page (e.g. a checklist) into a gear category.
export default function GearCallout({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="gear-callout">
      <span className="gear-callout__icon">
        <i className="bi bi-bag-heart" aria-hidden="true"></i>
      </span>
      <span className="gear-callout__text">{children}</span>
      <i className="bi bi-arrow-right gear-callout__arrow" aria-hidden="true"></i>
    </Link>
  );
}
