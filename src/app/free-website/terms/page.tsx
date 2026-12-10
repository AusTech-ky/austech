import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { offer, price } from "@/content/free-website";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Free website offer: terms and conditions",
  description: `The terms of ${site.name}'s free website offer for businesses in the Cayman Islands.`,
  alternates: { canonical: "/free-website/terms" },
};

const monthly = price(offer.monthly);
const setup = price(offer.setup);

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. The offer",
    body: (
      <>
        <p>
          {site.legalName} (&ldquo;{site.name}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) will design and build a
          one-page website (the &ldquo;Website&rdquo;) for your business (&ldquo;you&rdquo;) at no charge, on the
          condition that you subscribe to our hosting and support plan described below. These terms apply to everyone who
          accepts the offer, and form the agreement between you and us.
        </p>
        <p>
          The offer is open to businesses, sole traders, charities and community groups based in the Cayman Islands. We
          review every application and may decline any application, at our discretion and without giving a reason. We
          may change or end the offer for new applicants at any time; doing so does not affect websites already agreed.
        </p>
      </>
    ),
  },
  {
    title: "2. What the free website includes",
    body: (
      <ul>
        <li>
          <strong>One static page and a contact form.</strong> A single page with sections such as an introduction, your
          services or products, photos, opening hours, a map and your contact details, plus one contact form that sends
          enquiries to your email address. It does not include other forms, logins, online payments, bookings, a shop, a
          blog or any feature that stores data.
        </li>
        <li>
          <strong>Your content.</strong> You provide your logo, photos and text. We can help tidy up wording, but you are
          responsible for making sure you have the right to use everything you send us, and that it is accurate.
        </li>
        <li>
          <strong>
            {offer.revisionRounds} rounds of changes before launch.
          </strong>{" "}
          After you see the first version, you can ask for changes in up to {offer.revisionRounds} rounds before the
          Website goes live.
        </li>
        <li>
          <strong>Hosted by us.</strong> The Website runs on hosting that we choose and manage. It cannot be moved to
          another host or provider.
        </li>
      </ul>
    ),
  },
  {
    title: "3. Hosting and support fee",
    body: (
      <>
        <p>
          The hosting and support plan costs <strong>{monthly} per month</strong>, billed monthly in advance, starting on
          the day the Website goes live. It includes:
        </p>
        <ul>
          <li>hosting of the Website and an SSL certificate;</li>
          <li>
            <strong>
              up to {offer.supportHours} hour of support each month
            </strong>{" "}
            for small changes, such as replacing a photo, or changing text, prices or opening hours. Unused time does not
            carry over to the next month and cannot be exchanged for money or other services.
          </li>
        </ul>
        <p>
          Support beyond the included hour, new sections or pages, and changes to the design or layout are{" "}
          <strong>priced individually</strong>. We will give you a quote and get your approval before starting any paid
          work.
        </p>
        <p>
          If a payment is more than 14 days late, we may take the Website offline until the account is paid up. We may
          change the monthly fee with at least 60 days&apos; written notice, but not during your minimum term.
        </p>
      </>
    ),
  },
  {
    title: "4. Minimum term and cancelling",
    body: (
      <>
        <p>
          The plan has a <strong>minimum term of {offer.minimumMonths} months</strong> from the day the Website goes live,
          and then continues month to month. After the minimum term, either of us can cancel with 30 days&apos; written
          notice. If you cancel before the minimum term ends, the fees for the rest of the minimum term become due.
        </p>
        <p>
          When the plan ends, we take the Website offline. We will send you a copy of the content you provided on
          request. Your domain name, if registered in your name, stays yours.
        </p>
      </>
    ),
  },
  {
    title: `5. Optional setup package (${setup})`,
    body: (
      <>
        <p>
          For a one-time fee of <strong>{setup}</strong>, payable before the work starts, we will set up the following
          for your business where you want them:
        </p>
        <ul>
          <li>registering or connecting your domain name;</li>
          <li>custom email addresses on your domain;</li>
          <li>a Google Business Profile, so you appear on Google Maps;</li>
          <li>Google Analytics on the Website;</li>
          <li>a Google Ads account, ready for you to run ads;</li>
          <li>help setting up your Facebook and Instagram business pages.</li>
        </ul>
        <p>
          The setup fee covers our time only. <strong>Third-party costs are not included</strong> and are paid by you
          directly to the provider: for example, domain registration and renewal, email subscriptions (such as Google
          Workspace or Microsoft 365) and any advertising spend. These accounts are set up in your name and belong to you.
          Some services, such as Google Business Profile verification, depend on the provider and their timelines, which
          we do not control.
        </p>
      </>
    ),
  },
  {
    title: "6. Not included, priced separately",
    body: (
      <ul>
        <li>additional pages;</li>
        <li>payment pages and payment integrations, online booking and online shops;</li>
        <li>integrations with other software or systems;</li>
        <li>writing large amounts of copy, photography and logo design;</li>
        <li>running or managing advertising campaigns and social media accounts.</li>
      </ul>
    ),
  },
  {
    title: `7. The “Designed by ${site.name}” credit`,
    body: (
      <p>
        The Website will show a small &ldquo;Designed by {site.name}&rdquo; credit, linking to our website, at the bottom
        of the page. It must stay on the Website for as long as the Website is live. Removing or hiding it is a breach of
        these terms.
      </p>
    ),
  },
  {
    title: "8. Ownership and licence",
    body: (
      <>
        <p>
          <strong>
            {site.name} owns the code, design and templates of the Website
          </strong>
          , including anything we create while building or updating it. While your plan is active, we grant you a
          non-exclusive, non-transferable licence to use the Website for your business. You may not copy, move, resell or
          modify the code, or ask anyone else to.
        </p>
        <p>
          <strong>You own your content:</strong> your business name, logo, photos, text and domain name. You give us
          permission to use that content to build, host and update the Website.
        </p>
      </>
    ),
  },
  {
    title: "9. Use in our marketing",
    body: (
      <p>
        You agree that we may show the Website, its screenshots and your business name in our portfolio, on our website,
        on social media and in advertising, during and after your plan. We will not share any private information about
        your business without your permission.
      </p>
    ),
  },
  {
    title: "10. Acceptable use",
    body: (
      <p>
        The Website may not be used for anything illegal, misleading, offensive or that infringes anyone else&apos;s
        rights. We may refuse to publish content, or take the Website offline, if it breaks this rule, and we will tell
        you why.
      </p>
    ),
  },
  {
    title: "11. Responsibility",
    body: (
      <>
        <p>
          We take reasonable care to keep the Website online and secure, but we do not guarantee that it will be available
          at all times or free of errors. Planned maintenance and problems with third-party services can cause
          interruptions.
        </p>
        <p>
          To the extent the law allows, we are not responsible for indirect losses, such as lost profits or lost
          business, and our total responsibility to you under these terms is limited to the fees you paid us in the 12
          months before the claim.
        </p>
      </>
    ),
  },
  {
    title: "12. General",
    body: (
      <>
        <p>
          We may update these terms from time to time. Changes apply to new applicants straight away, and to existing
          customers 30 days after we notify you. These terms are governed by the laws of the Cayman Islands, and the
          courts of the Cayman Islands have jurisdiction.
        </p>
        <p>
          Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone.display}. See also our{" "}
          <Link href="/privacy">privacy policy</Link>.
        </p>
      </>
    ),
  },
];

export default function FreeWebsiteTermsPage() {
  return (
    <>
      <PageHeader
        title={
          <>
            Free website offer: <span className="accent-serif">terms and conditions</span>
          </>
        }
        lead={
          <>
            The full terms of our <Link href="/free-website" className="text-navy underline underline-offset-4">free website offer</Link>,
            in plain English.
          </>
        }
      />
      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="max-w-2xl space-y-12">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-h3 font-semibold text-ink">{s.title}</h2>
                <div className="mt-4 space-y-4 text-[1rem] leading-relaxed text-ink-2 [&_a]:text-navy [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 hover:[&_a]:decoration-navy [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                  {s.body}
                </div>
              </div>
            ))}
            <p className="border-t border-line pt-6 text-[0.85rem] text-muted">Last updated {offer.termsUpdated}.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
