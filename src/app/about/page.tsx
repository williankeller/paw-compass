import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "About PawCompass" },
  description:
    "PawCompass gives pet owners straight answers and simple tools: food safety checks, age calculators, and pet profiles, all checked against veterinary sources.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container mt-5">
        <div className="row d-flex align-items-center">
          <div className="col-lg-8">
            <h1 className="h3">About PawCompass</h1>
            <p>
              PawCompass answers the questions every pet owner googles at some point, usually while
              holding something their dog just tried to eat. Is this food safe? How old is my cat,
              really? What does this symptom mean? The internet answers these with ten paragraphs of
              filler before getting to the point. We answer them straight.
            </p>

            <h2 className="h3">How we work</h2>
            <p>
              Every safety verdict on this site is checked against real veterinary sources: the
              ASPCA Animal Poison Control guidance, the Merck Veterinary Manual, and Pet Poison
              Helpline. Where the evidence is thin, we choose the stricter rating on purpose. And
              because this is educational content, not veterinary advice, every page says so and
              points you to your vet and the poison hotlines when it matters.
            </p>
            <p>
              Your pet profiles stay in your browser: no account, no sign-up, no data we could ever
              lose or leak.
            </p>
          </div>
          <div className="col-lg-4 text-center">
            <img
              loading="eager"
              src="/images/base/meevee.png"
              alt="Our beloved cat: Meevee"
              className="img-fluid rounded"
              width={300}
            />
          </div>
        </div>
      </section>

      <section className="mt-5 py-4 discover-places">
        <div className="container text-center">
          <h2 className="mt-3 h3">Where it started</h2>
          <p className="mb-0" style={{ maxWidth: "44rem", margin: "0 auto" }}>
            PawCompass began with a kitten named Meevee and the frustration of finding trustworthy
            pet information online. It has grown into a small set of tools we wished existed: quick
            to use, honest about what they know, and free.
          </p>
          <div className="d-flex flex-wrap gap-2 justify-content-center mt-4 mb-3">
            <Link href="/foods" className="btn btn-purple">
              Can my pet eat that?
            </Link>
            <Link href="/tools/pet-age-calculator" className="btn btn-notfound-ghost">
              Pet age calculator
            </Link>
            <Link href="/my-pets" className="btn btn-notfound-ghost">
              My pets
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
