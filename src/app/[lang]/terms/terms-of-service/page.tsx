import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n-server";

const LAST_UPDATE = "August 23, 2026";

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions - PawCompass" },
  description: `PawCompass Terms & Conditions, last updated on ${LAST_UPDATE}.`,
  robots: { index: false, follow: false },
};

export default async function TermsPage() {
  const { t } = await getI18n();
  return (
    <section className="container my-5" lang="en">
      {t.legal.englishOnly && (
        <p className="alert alert-light border small" lang="pt-BR">
          {t.legal.englishOnly}
        </p>
      )}
      <h3>Terms &amp; Conditions</h3>
      <small className="d-block text-muted mb-4">Last Updated: {LAST_UPDATE}</small>

      <p>
        These Terms &amp; Conditions (&quot;Terms&quot;) govern your use of PawCompass
        (&quot;PawCompass,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), a directory of
        pet-friendly places and services. By accessing or using our website, you agree to these
        Terms. If you do not agree, please do not use the site.
      </p>

      <h4 className="mt-4">How Our Directory Is Compiled</h4>
      <p>
        PawCompass aggregates information about pet-related places from publicly available sources
        so that pet owners can discover them in one place. These sources include:
      </p>
      <ul>
        <li>
          Community mapping data from <strong>OpenStreetMap</strong>, © OpenStreetMap contributors,
          made available under the Open Database License (ODbL);
        </li>
        <li>Mapping and places data providers used to fill gaps in coverage; and</li>
        <li>Information published on the businesses&apos; own public websites.</li>
      </ul>
      <p>
        We display this information to help users find and evaluate pet services. Trademarks,
        business names, and logos remain the property of their respective owners, and their
        appearance in the directory does not imply any endorsement or affiliation.
      </p>

      <h4 className="mt-4">Use of Artificial Intelligence</h4>
      <p>
        In the interest of transparency: some content on PawCompass is created with the help of
        artificial intelligence. We use automated AI tools to read publicly available information
        about a place and generate or enrich listing content, for example pet-owner-focused
        summaries and descriptions, category and amenity tags, and inferred attributes such as pet
        policies or fees.
      </p>
      <p>
        AI-generated content can be inaccurate, incomplete, or out of date. We apply a confidence
        threshold: lower-confidence output is reviewed by a person before publication, and listings
        we have re-checked recently may display a &quot;verified&quot; badge. Even so, all directory
        content is provided{" "}
        <strong>&quot;as is,&quot; for general informational purposes only</strong>, and is{" "}
        <strong>not professional advice</strong>, including veterinary, medical, health, or safety
        advice. Always confirm important details (such as hours, prices, pet policies, and emergency
        availability) directly with the business before relying on them.
      </p>

      <h4 className="mt-4">No Warranty</h4>
      <p>
        We do not warrant that listings are accurate, complete, current, or free of errors, and we
        are not responsible for the acts, omissions, products, or services of any business listed.
        Your use of the directory and any reliance on its content is at your own risk.
      </p>

      <h4 className="mt-4">Reviews and User Content</h4>
      <p>
        You may submit reviews and ratings. You are responsible for the content you submit and agree
        that it will be truthful, based on genuine experience, and free of unlawful, defamatory, or
        infringing material. Reviews are moderated and are held pending approval before they appear.
        By submitting content, you grant PawCompass a non-exclusive, royalty-free license to
        display, reproduce, and distribute it in connection with the service. We may remove content
        at our discretion.
      </p>

      <h4 className="mt-4">Corrections and Removal Requests</h4>
      <p>
        If you are a business owner or authorized representative and believe a listing is
        inaccurate, or you would like your business&apos;s information corrected or removed, please
        contact us and we will review your request. We aim to honor reasonable correction and
        removal requests promptly.
      </p>

      <h4 className="mt-4">Third-Party Links</h4>
      <p>
        Listings may link to third-party websites that we do not control. We are not responsible for
        the content, policies, or practices of those websites.
      </p>

      <h4 className="mt-4">Limitation of Liability</h4>
      <p>
        To the fullest extent permitted by law, PawCompass and its team will not be liable for any
        indirect, incidental, or consequential damages arising from your use of, or inability to
        use, the service or its content.
      </p>

      <h4 className="mt-4">Changes to These Terms</h4>
      <p>
        We may update these Terms from time to time. Changes will be posted on this page with an
        updated &quot;Last Updated&quot; date. Your continued use of PawCompass after changes take
        effect constitutes acceptance of the revised Terms.
      </p>

      <h4 className="mt-4">Contact</h4>
      <p>
        Questions about these Terms, or correction and removal requests, can be sent to us through
        the contact details provided on the site.
      </p>
    </section>
  );
}
