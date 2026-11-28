import type { Metadata } from "next";
import MyPets from "@/components/MyPets";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.myPetsPage.metaTitle,
    description: t.myPetsPage.metaDescription,
    ...localeAlternates(locale, "/my-pets"),
    robots: { index: false },
  };
}

export default async function MyPetsPage() {
  const { t } = await getI18n();
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">{t.myPetsPage.title}</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "40rem" }}>
        {t.myPetsPage.lead}
      </p>
      <MyPets />
    </section>
  );
}
