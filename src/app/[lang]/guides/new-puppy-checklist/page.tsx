import ChecklistPage, { checklistMetadata } from "@/components/ChecklistPage";

export function generateMetadata() {
  return checklistMetadata("puppy");
}

export default function NewPuppyChecklistPage() {
  return <ChecklistPage kind="puppy" />;
}
