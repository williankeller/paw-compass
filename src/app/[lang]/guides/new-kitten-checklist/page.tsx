import ChecklistPage, { checklistMetadata } from "@/components/ChecklistPage";

export function generateMetadata() {
  return checklistMetadata("kitten");
}

export default function NewKittenChecklistPage() {
  return <ChecklistPage kind="kitten" />;
}
