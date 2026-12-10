"use server";

import { headers } from "next/headers";
import { applicationOptions } from "@/content/free-website";
import { site } from "@/content/site";
import { allowSubmission, clientIp, verifyTurnstile } from "@/lib/form-guard";
import { isSesConfigured, sendSesEmail } from "@/lib/ses";
import {
  applicationAcknowledgementEmail,
  applicationAdminEmail,
  type ApplicationEmailData,
} from "@/lib/application-emails";

export type ApplicationField =
  | "name"
  | "business"
  | "email"
  | "phone"
  | "island"
  | "industry"
  | "currentSite"
  | "currentUrl"
  | "siteType"
  | "message"
  | "terms";

export type ApplicationValues = Partial<Record<ApplicationField, string>>;

export type ApplicationState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ApplicationField, string>>;
  values?: ApplicationValues;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const label = (list: readonly { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label;

export async function submitApplication(_prev: ApplicationState, formData: FormData): Promise<ApplicationState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();

  // Honeypot: real people never fill this in.
  if (get("website")) return { status: "success" };

  const ip = clientIp(await headers());
  if (!allowSubmission(ip)) {
    return { status: "error", message: `That's a lot of messages. Please try again later, or email us at ${site.email}.` };
  }

  const values = {
    name: get("name"),
    business: get("business"),
    email: get("email"),
    phone: get("phone"),
    island: get("island"),
    industry: get("industry"),
    currentSite: get("currentSite"),
    currentUrl: get("currentUrl"),
    siteType: get("siteType"),
    message: get("message"),
    terms: get("terms"),
  };

  const errors: ApplicationState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please tell us your name.";
  if (values.business.length < 2) errors.business = "Please tell us your business name.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a phone number we can call.";
  if (!(applicationOptions.islands as readonly string[]).includes(values.island)) errors.island = "Choose an island.";
  if (values.industry.length < 2) errors.industry = "Tell us briefly what your business does.";
  if (!label(applicationOptions.hasWebsite, values.currentSite)) errors.currentSite = "Choose one.";
  if (!label(applicationOptions.siteType, values.siteType)) errors.siteType = "Choose one.";
  if (values.message.length > 3000) errors.message = "Please keep this under 3,000 characters.";
  if (values.terms !== "yes") errors.terms = "Please read and accept the offer terms.";

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  // Checked after the fields so a typo doesn't burn the visitor's single-use token.
  if (!(await verifyTurnstile(get("cf-turnstile-response"), ip))) {
    return { status: "error", message: "We couldn't confirm you're not a bot. Please try again.", values };
  }

  const data: ApplicationEmailData = {
    name: values.name,
    business: values.business,
    email: values.email,
    phone: values.phone,
    island: values.island,
    industry: values.industry,
    currentSite: label(applicationOptions.hasWebsite, values.currentSite)!,
    currentUrl: values.currentUrl || undefined,
    siteType: label(applicationOptions.siteType, values.siteType)!,
    message: values.message || "",
  };

  try {
    await deliver(data);
  } catch (err) {
    console.error("[application] delivery failed", err);
    return {
      status: "error",
      message: `Sorry, something went wrong sending your application. Please email us at ${site.email}.`,
      values,
    };
  }

  return { status: "success" };
}

/** Same delivery as the contact form: SES when configured, otherwise the server log. */
async function deliver(data: ApplicationEmailData) {
  const admin = applicationAdminEmail(data);
  if (!isSesConfigured()) {
    console.info(`[application] ${admin.subject}\n${admin.text}`);
    return;
  }
  const from = process.env.INQUIRY_FROM ?? `${site.name} <website@${new URL(site.url).hostname}>`;
  await sendSesEmail({ from, to: [process.env.INQUIRY_TO ?? site.email], replyTo: [data.email], ...admin });
  try {
    await sendSesEmail({ from, to: [data.email], replyTo: [site.email], ...applicationAcknowledgementEmail(data) });
  } catch (err) {
    console.error("[application] acknowledgement failed", err);
  }
}
