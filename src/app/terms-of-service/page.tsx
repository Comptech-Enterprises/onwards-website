import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout, { type LegalSection } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Use | Onward Workspaces",
  description:
    "Terms of Use governing your access to and use of the Onward Coworkx Pvt. Ltd. website, mobile application and services.",
  alternates: { canonical: "/terms-of-service" },
};

const sections: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    content: (
      <>
          <p>
            By using this Website, you agree to comply with these Terms, as well as
            any additional terms, guidelines, or rules that may apply to specific
            sections of the Website. These Terms form a legal agreement between you
            and Onward Coworkx Pvt. Ltd. (“the Company”).
          </p>
      </>
    ),
  },
  {
    id: "use-of-the-website",
    title: "Use of the Website",
    content: (
      <>
          <p>
            You agree to use the Website for lawful purposes and in a manner that
            does not infringe the rights of, or restrict or inhibit the use and
            enjoyment of the Website by any third party. Prohibited behavior
            includes, but is not limited to:
          </p>
          <ul>
            <li>
              Engaging in any activity that could harm or disrupt the Website or the
              services offered.
            </li>
            <li>
              Attempting to gain unauthorized access to the Website or related
              systems or networks.
            </li>
            <li>
              Using any automated means, such as bots or crawlers, to access the
              Website without prior consent.
            </li>
          </ul>
      </>
    ),
  },
  {
    id: "account-registration",
    title: "Account Registration",
    content: (
      <>
          <p>
            To access certain services or features on the Website (such as booking a
            coworking space, signing up for memberships, or receiving newsletters),
            you may be required to create an account with us. By registering, you
            agree to provide accurate, complete, and up-to-date information.
          </p>
          <p>
            You are responsible for maintaining the confidentiality of your account
            and password, as well as for all activities that occur under your
            account. If you suspect any unauthorized use of your account, you must
            immediately notify us.
          </p>
      </>
    ),
  },
  {
    id: "services-and-membership",
    title: "Services and Membership",
    content: (
      <>
          <p>
            The Company provides coworking spaces and related services as outlined
            on the Website. Memberships, pricing, and services may vary by location
            and are subject to availability. By registering for services, you agree
            to the terms outlined in our <strong>Membership Agreement</strong>{" "}
            (which may be provided separately or accessible via the Website) in
            addition to these Terms.
          </p>
      </>
    ),
  },
  {
    id: "payment-terms",
    title: "Payment Terms",
    content: (
      <>
          <p>
            For any services or products purchased via the Website, you agree to pay
            all applicable fees as set forth at the time of purchase. Payments may
            be processed via third-party payment providers, and you agree to comply
            with their terms and conditions.
          </p>
          <p>
            Onward Coworkx Pvt. Ltd. reserves the right to modify pricing, cancel
            services, or change payment terms at its discretion. Refunds,
            cancellations, or changes to your membership or services will be handled
            according to the <strong>Refund and Cancellation Policy</strong>{" "}
            available on the Website.
          </p>
      </>
    ),
  },
  {
    id: "user-content",
    title: "User Content",
    content: (
      <>
          <p>
            You may have the ability to submit content (such as reviews, feedback,
            or other user-generated material) to the Website. By submitting content,
            you grant us a worldwide, royalty-free, and perpetual license to use,
            modify, distribute, and display such content in connection with the
            operation of the Website.
          </p>
          <p>You agree that your content:</p>
          <ul>
            <li>Does not infringe any intellectual property rights or violate any laws.</li>
            <li>
              Is accurate and does not contain offensive, harmful, or defamatory
              material.
            </li>
          </ul>
      </>
    ),
  },
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    content: (
      <>
          <p>
            Your use of the Website is governed by our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>, which outlines how we
            collect, use, and protect your personal information. By using the
            Website, you consent to the practices described in the Privacy Policy.
          </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: (
      <>
          <p>
            The content, design, and layout of the Website, including text,
            graphics, logos, images, and software, are protected by copyright and
            trademark laws. You agree not to reproduce, distribute, or otherwise use
            any content from the Website without prior written permission from us.
          </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content: (
      <>
          <p>
            To the fullest extent permitted by law, we shall not be liable for any
            direct, indirect, incidental, special, or consequential damages, or any
            loss of profits, revenue, data, or business opportunity arising out of
            or in connection with your use of the Website or services, even if we
            have been advised of the possibility of such damages.
          </p>
      </>
    ),
  },
  {
    id: "indemnification",
    title: "Indemnification",
    content: (
      <>
          <p>
            You agree to indemnify, defend, and hold harmless Onward Coworkx Private
            Limited, its affiliates, officers, employees, agents, and licensors from
            and against any claims, damages, liabilities, costs, and expenses
            (including reasonable attorneys’ fees) arising out of your violation of
            these Terms or your use of the Website or services.
          </p>
      </>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    content: (
      <>
          <p>
            The Company reserves the right to suspend or terminate your access to
            the Website or services, without notice, for any reason, including if we
            believe you have violated these Terms. Upon termination, your right to
            use the Website and services will immediately cease.
          </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    content: (
      <>
          <p>
            These Terms shall be governed by and construed in accordance with the
            laws of India. Any disputes arising out of or in connection with these
            Terms shall be subject to the exclusive jurisdiction of the courts in
            New Delhi, India.
          </p>
      </>
    ),
  },
  {
    id: "changes-to-the-terms",
    title: "Changes to the Terms",
    content: (
      <>
          <p>
            The Company reserves the right to update or revise these Terms at any
            time, and such changes will be effective immediately upon posting to the
            Website. It is your responsibility to review these Terms periodically
            for updates.
          </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <>
          <p>
            For questions, requests or complaints about this policy or your personal
            information, please contact:{" "}
            <a href="mailto:info@onwardworkspaces.com" className="text-[#E8632B] hover:underline">
              info@onwardworkspaces.com
            </a>
          </p>
      </>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      title="Terms of Use"
      dateLabel="Effective Date: 5 December 2026"
      sections={sections}
      intro={
        <>
        <p>
          Welcome to Onward Coworkx Pvt. Ltd. (“we”, “our”, “us”). By accessing or
          using our website (the “Website”) and mobile application, including
          browsing, making inquiries, or subscribing to our services, you agree to
          comply with and be bound by the following Terms of Use (“Terms”). Please
          read them carefully before using the same. If you do not agree to these
          Terms, you should refrain from using the Website or mobile application.
        </p>
        </>
      }
    />
  );
}
