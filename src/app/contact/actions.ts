"use server";

export type State = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: Record<string, string>;
};

const limits = { name: 100, email: 200, phone: 30, details: 3000 };

async function saveToSheet(data: Record<string, string>) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_SECRET;
  if (!url || !secret) throw new Error("Google Sheet is not configured");

  const res = await fetch(url, {
    method: "POST",
    body: JSON.stringify({ ...data, secret }),
    signal: AbortSignal.timeout(10_000),
  });
  const body = await res.json();
  if (!body.ok) throw new Error("Google Sheet rejected the enquiry");
}

async function sendEmail(data: Record<string, string>) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    throw new Error("Resend is not configured");
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      reply_to: data.email,
      subject: `New project enquiry from ${data.name.replace(/\s+/g, " ")}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\n\n${data.details}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend returned ${res.status}`);
}

export async function submitEnquiry(_: State, form: FormData): Promise<State> {
  // Bots fill the hidden field; people never see it.
  if (form.get("website")) return { status: "success" };

  const data = Object.fromEntries(
    Object.entries(limits).map(([key, max]) => [
      key,
      String(form.get(key) ?? "").trim().slice(0, max),
    ]),
  );

  if (!data.name || !data.details || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return {
      status: "error",
      message: "Please add your name, a valid email and a few words about the project.",
      values: data,
    };
  }

  const source = form.get("source");
  if (source === "shopify-landing") {
    data.details = `[Shopify landing page] ${data.details}`;
  } else if (source === "hire-developers") {
    data.details = `[Hire developers page] ${data.details}`;
  } else if (source === "wordpress-services") {
    data.details = `[WordPress services page] ${data.details}`;
  } else if (source === "hire-wordpress-developers") {
    data.details = `[Hire WordPress developers page] ${data.details}`;
  } else if (source === "ai-automation-services") {
    data.details = `[AI automation services page] ${data.details}`;
  } else if (source === "mobile-app-services") {
    data.details = `[Mobile app services page] ${data.details}`;
  } else if (source === "shopify-migration") {
    data.details = `[Shopify migration page] ${data.details}`;
  } else if (source === "speed-optimization") {
    data.details = `[Speed optimization page] ${data.details}`;
  } else if (source === "local-seo") {
    data.details = `[Local SEO page] ${data.details}`;
  } else if (source === "technical-seo") {
    data.details = `[Technical SEO page] ${data.details}`;
  } else if (source === "on-page-seo") {
    data.details = `[On-page SEO page] ${data.details}`;
  } else if (source === "shopify-seo") {
    data.details = `[Shopify SEO page] ${data.details}`;
  } else if (source === "ecommerce-seo") {
    data.details = `[Ecommerce SEO page] ${data.details}`;
  } else if (source === "content-writing") {
    data.details = `[Content writing page] ${data.details}`;
  } else if (source === "google-ads") {
    data.details = `[Google Ads page] ${data.details}`;
  } else if (source === "meta-ads") {
    data.details = `[Meta ads page] ${data.details}`;
  } else if (source === "email-marketing") {
    data.details = `[Email marketing page] ${data.details}`;
  } else if (source === "cro") {
    data.details = `[Conversion rate optimization page] ${data.details}`;
  } else if (source === "wordpress-seo") {
    data.details = `[WordPress SEO page] ${data.details}`;
  } else if (source === "woocommerce-seo") {
    data.details = `[WooCommerce SEO page] ${data.details}`;
  } else if (source === "accessibility") {
    data.details = `[Accessibility page] ${data.details}`;
  } else if (source === "website-services") {
    data.details = `[Website services page] ${data.details}`;
  } else if (source === "woocommerce-services") {
    data.details = `[WooCommerce services page] ${data.details}`;
  } else if (source === "hire-woocommerce-developers") {
    data.details = `[Hire WooCommerce developers page] ${data.details}`;
  }

  // The enquiry is safe if at least one of the two receives it.
  const results = await Promise.allSettled([saveToSheet(data), sendEmail(data)]);
  for (const result of results) {
    if (result.status === "rejected") console.error(result.reason);
  }
  if (results.every((result) => result.status === "rejected")) {
    return {
      status: "error",
      message: "Something went wrong and your message was not sent. Please try again later.",
      values: data,
    };
  }
  return { status: "success" };
}
