import { site } from "@/content/site";
import { offer, price } from "@/content/free-website";
import { INK, MUTED, defaultLogo, details, esc, shell, type Email } from "@/lib/inquiry-emails";

/**
 * The two emails a free website application sends, in the same branded
 * shell as the contact form's. Preview them in development at /emails/preview.
 */

export type ApplicationEmailData = {
  name: string;
  business: string;
  email: string;
  phone: string;
  island: string;
  industry: string;
  currentSite: string;
  currentUrl?: string;
  setup: string;
  message: string;
};

function rows(d: ApplicationEmailData): [string, string | undefined][] {
  return [
    ["Name", d.name],
    ["Business", d.business],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Island", d.island],
    ["What they do", d.industry],
    ["Website today", d.currentUrl ? `${d.currentSite} (${d.currentUrl})` : d.currentSite],
    [`Setup package (${price(offer.setup)})`, d.setup],
    ["About the business", d.message],
  ];
}

/** Sent to Austech. Reply-to is the applicant. */
export function applicationAdminEmail(d: ApplicationEmailData, logoUrl = defaultLogo): Email {
  const subject = `Free website application: ${d.business}`;
  const all = rows(d);
  const html = shell({
    logoUrl,
    preheader: `${d.name} applied for a free website for ${d.business}.`,
    body: `<h1 style="margin:0 0 8px;font-size:24px;line-height:31px;font-weight:700;color:${INK};">${esc(d.business)} applied for a free website.</h1>
<p style="margin:0 0 26px;font-size:15px;line-height:23px;color:${MUTED};">Sent from the free website page on ${esc(new URL(site.url).hostname)}. They agreed to the offer terms.</p>
${details(all)}`,
  });
  const text = [subject, "", ...all.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), "", "They agreed to the offer terms."].join("\n");
  return { subject, text, html };
}

/** Sent to the applicant. */
export function applicationAcknowledgementEmail(d: ApplicationEmailData, logoUrl = defaultLogo): Email {
  const first = d.name.trim().split(/\s+/)[0];
  const subject = `We've received your free website application · ${site.name}`;
  const html = shell({
    logoUrl,
    preheader: "Thanks for applying. We'll be in touch soon.",
    body: `<h1 style="margin:0 0 12px;font-size:24px;line-height:31px;font-weight:700;color:${INK};">Hello ${esc(first)}, we've received your application for ${esc(d.business)}.</h1>
<p style="margin:0 0 28px;font-size:15px;line-height:24px;color:${MUTED};">We'll be in touch soon to talk about your site.</p>
<p style="margin:0 0 10px;font-size:13px;font-weight:600;color:${INK};">What you sent us</p>
${details(rows(d).filter(([k]) => k !== "Email"))}
<p style="margin:28px 0 0;font-size:15px;line-height:24px;color:${INK};">The ${esc(site.name)} team</p>`,
  });
  const text = [
    `Hello ${first}, we've received your application for ${d.business}.`,
    "",
    "We'll be in touch soon to talk about your site.",
    "",
    ...rows(d)
      .filter(([k, v]) => k !== "Email" && v)
      .map(([k, v]) => `${k}: ${v}`),
    "",
    `The ${site.name} team`,
    `${site.email} · ${site.phone.display}`,
  ].join("\n");
  return { subject, text, html };
}
