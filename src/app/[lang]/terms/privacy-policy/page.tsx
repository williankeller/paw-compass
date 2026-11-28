import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import { getI18n } from "@/lib/i18n-server";

const LAST_UPDATE = "Wednesday, 13th March 2024";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy - PawCompass" },
  description: `PawCompass Privacy Policy, last updated on ${LAST_UPDATE}`,
  robots: { index: false, follow: false },
};

export default async function PrivacyPolicyPage() {
  const { t } = await getI18n();
  return (
    <section className="container my-5" lang="en">
      {t.legal.englishOnly && (
        <p className="alert alert-light border small" lang="pt-BR">
          {t.legal.englishOnly}
        </p>
      )}
      <h3>Privacy Policy for PawCompass</h3>
      <small className="d-block text-muted mb-4">Last Updated: {LAST_UPDATE}</small>
      <p>
        Welcome to PawCompass (&quot;PawCompass,&quot; &quot;we,&quot; &quot;us,&quot; or
        &quot;our&quot;). PawCompass, The Ultimate Pet Places Directory for Pet Lovers, is committed
        to protecting your privacy. This Privacy Policy explains how your information is collected,
        used, and disclosed by PawCompass. By using our website and services, you agree to the
        collection and use of information in accordance with this policy.
      </p>

      <h4 className="mt-4">Information We Collect</h4>
      <p>
        PawCompass is designed to help you discover the best pet places without the need to provide
        personal information. We do not require users to sign up or sign in, and we do not collect
        personal data except as described below:
      </p>

      <h4 className="mt-4">Google Analytics</h4>
      <p>
        We use Google Analytics to collect and process statistical data about the use of our
        website. This may include details such as your device type, browser type, IP address, and
        how you interact with our website. Google Analytics collects this information to provide us
        with insights into how our website is used, which helps us improve our services. The data
        collected is anonymized and does not include personal information.
      </p>

      <h4 className="mt-4">Reviews</h4>
      <p>
        Our platform allows users to write reviews and rate pet places. Submitting your name and
        comments is optional. If you choose to provide a name or comments in your review, please be
        aware that this information may be visible to other users of PawCompass.
      </p>

      <h4 className="mt-4">How We Compile Listings and Our Use of AI</h4>
      <p>
        Listings on PawCompass are compiled from publicly available sources, including community
        mapping data from OpenStreetMap (© OpenStreetMap contributors), mapping and places data
        providers, and information published on the businesses&apos; own websites. To describe these
        places in a way that is useful to pet owners, some listing content (such as summaries,
        descriptions, tags, and attributes like whether a place is pet-friendly or its amenities) is
        generated or enriched using automated artificial intelligence (AI) tools applied to that
        publicly available information.
      </p>
      <p>
        AI-generated content may contain errors, omissions, or out-of-date information.
        Lower-confidence AI output is held for human review before it is published, and our
        &quot;verified&quot; badge indicates a listing whose details were checked more recently.
        This content is provided for general informational purposes only and is not professional
        advice (including veterinary, medical, or safety advice). Please confirm important details
        directly with the business. See our{" "}
        <Link href="/terms/terms-of-service">Terms &amp; Conditions</Link> for more detail on how
        our directory data is sourced and generated.
      </p>

      <h4 className="mt-4">Cookies</h4>
      <p>
        PawCompass uses essential cookies to enhance your experience on our website. These cookies
        are necessary for the website to function and cannot be switched off in our systems. They
        include, but are not limited to, session tokens, acceptance of terms, the content of your
        latest searches, and your current location if you have provided consent. Cookies are stored
        on your device only with your permission.
      </p>

      <h4 className="mt-4">How We Use Your Information</h4>
      <p>The information we collect is used to:</p>
      <ul>
        <li>Provide, operate, and maintain our website</li>
        <li>Improve, personalize, and expand our website</li>
        <li>Understand and analyze how you use our website</li>
        <li>Develop new products, services, features, and functionality</li>
      </ul>

      <h4 className="mt-4">Your Consent</h4>
      <p>By using PawCompass, you consent to our Privacy Policy and agree to its terms.</p>

      <h4 className="mt-4">Changes to This Privacy Policy</h4>
      <p>
        We may update our Privacy Policy from time to time. We will notify you of any changes by
        posting the new Privacy Policy on this page. You are advised to review this Privacy Policy
        periodically for any changes.
      </p>
    </section>
  );
}
