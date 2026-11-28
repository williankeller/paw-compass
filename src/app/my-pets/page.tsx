import type { Metadata } from "next";
import MyPets from "@/components/MyPets";

export const metadata: Metadata = {
  title: "My pets",
  description:
    "Save your pets' profiles: name, species and birthday. See their age in human years and get search results tailored to your companions.",
  alternates: { canonical: "/my-pets" },
  robots: { index: false },
};

export default function MyPetsPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">My pets</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "40rem" }}>
        Profiles live only in this browser: no account, no sign-up. Add a birthday and we will keep
        track of their age and life stage.
      </p>
      <MyPets />
    </section>
  );
}
