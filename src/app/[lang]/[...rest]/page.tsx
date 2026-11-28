import { notFound } from "next/navigation";

// Any URL that matches no page renders the localized [lang]/not-found.tsx.
export default function CatchAll() {
  notFound();
}
