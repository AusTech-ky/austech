import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { offer, plans, price } from "@/content/free-website";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Free website offer: terms and conditions",
  description: `The terms of ${site.name}'s free website offer for businesses in the Cayman Islands.`,
  alternates: { canonical: "/free-website/terms" },
};

const [standard, advanced] = plans;

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. The offer",
    body: (
      <>
        <p>
          {site.legalName} (&ldquo;{site.name}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) will design and build a website
          (the &ldquo;Website&rdquo;) for your business (&ldquo;you&rdquo;) at no charge. In return, you subscribe to one
          of our monthly hosting plans for as long as you use the Website. These terms apply to everyone who accepts the
          offer, and form the agreement between you and us.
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
    title: "2. What we build",
    body: (
      <ul>
        <li>
          <strong>Agreed with you first.</strong> Before we start, we agree in writing (email is fine) what the Website
          will include: its pages, sections and features. That written scope is what we build for free.
        </li>
        <li>
          <strong>Your content.</strong> You provide your logo, photos and text. We can help tidy up wording, but you are
          responsible for making sure you have the right to use everything you send us, and that it is accurate.
        </li>
        <li>
          <strong>Changes before launch.</strong> You can review the Website and ask for reasonable changes within the
          agreed scope before it goes live.
        </li>
        <li>
          <strong>Hosted by us.</strong> The Website runs on hosting that we choose and manage. It cannot be moved to
          another host or provider.
        </li>
      </ul>
    ),
  },
  {
    title: "3. Hosting plans",
    body: (
      <>
        <p>
          Hosting is billed monthly in advance, starting on the day the Website goes live. The plan depends on what the
          Website does, and we confirm it with you before we start building:
        </p>
        <ul>
          <li>
            <strong>
              {standard.name}: {price(standard.monthly)} per month
            </strong>
            , for websites that show off your business: what you do, photos and how to reach you.
          </li>
          <li>
            <strong>
              {advanced.name}: {price(advanced.monthly)} per month
            </strong>
            , for websites with an online shop, bookings, payments, custom features or integrations with other systems.
          </li>
        </ul>
        <p>
          Every plan includes secure hosting and{" "}
          <strong>
            up to {offer.supportHours} hour of support each month
          </strong>{" "}
          for small changes, such as replacing a photo, or changing text, prices or opening hours. Unused time does not
          carry over to the next month and cannot be exchanged for money or other services.
        </p>
        <p>
          Support beyond the included hour, and new pages or features after launch, are <strong>priced individually</strong>.
          We will give you a quote and get your approval before starting any paid work. If new features mean the Website
          needs the Advanced plan, we will tell you before the change and the new price applies from the next month.
        </p>
        <p>
          If a payment is more than 14 days late, we may take the Website offline until the account is paid up. We may
          change plan prices with at least 60 days&apos; written notice.
        </p>
      </>
    ),
  },
  {
    title: "4. No minimum term; cancelling",
    body: (
      <>
        <p>
          There is <strong>no minimum term</strong>. Hosting runs month to month from the day the Website goes live, and
          either of us can cancel at any time with {offer.noticeDays} days&apos; written notice. Fees already paid are not
          refunded for part of a month.
        </p>
        <p>
          When hosting ends, we take the Website offline. We will send you a copy of the content you provided on request.
          Your domain name, if registered in your name, stays yours.
        </p>
      </>
    ),
  },
  {
    title: "5. Third-party costs",
    body: (
      <p>
        Costs charged by other providers are not included and are paid by you: for example, domain registration and
        renewal, email subscriptions, payment processing fees and advertising spend.
      </p>
    ),
  },
  {
    title: "6. Not included, priced separately",
    body: (
      <ul>
        <li>work outside the scope agreed before the build;</li>
        <li>new pages or features after launch;</li>
        <li>support beyond the hour included each month;</li>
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
