import { emailMarketingConsent } from "../../../lib/contact-consent";
import { readPreferences } from "../../../lib/cookie-consent";

const privacyVersion = "altayr-website-contact-v1";

function parseUrl(value: string) {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const originProtocol = process.env.NODE_ENV === "development" ? /^(https?):\/\// : /^https:\/\//;
  if (!origin || !host || !originProtocol.test(origin) || parseUrl(origin)?.host !== host) {
    return Response.json({ error: "Origine non valida." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Formato della richiesta non valido." }, { status: 415 });
  }
  const pliosUrl = process.env.PLIOS_CONTACT_FORM_ENDPOINT;
  const secret = process.env.PLIOS_CONTACT_FORM_SECRET;
  if (!pliosUrl || !secret) return Response.json({ error: "Invio non disponibile." }, { status: 503 });

  try {
    if (Number(request.headers.get("content-length")) > 16_384) return new Response(null, { status: 413 });
    const body = await request.text();
    if (Buffer.byteLength(body) > 16_384) return new Response(null, { status: 413 });
    const submission = JSON.parse(body);
    if (!submission || typeof submission.pageUrl !== "string"
      || parseUrl(submission.pageUrl)?.origin !== origin || submission.privacyAcknowledged !== true
      || typeof submission.phone !== "string" || !submission.phone.trim()) {
      return Response.json({ error: "Controlla i dati della richiesta." }, { status: 400 });
    }
    if (submission.website) return Response.json({ ok: true });

    const response = await fetch(pliosUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
      body: JSON.stringify({
        submissionId: submission.submissionId,
        firstName: submission.firstName,
        lastName: submission.lastName,
        email: submission.email,
        phone: submission.phone,
        pageUrl: submission.pageUrl,
        answers: submission.answers,
        attribution: readPreferences(request.headers.get("cookie") || "")?.advertising
          ? submission.attribution
          : {},
        privacyVersion,
        privacyAcknowledged: true,
        marketingConsent: typeof submission.marketingConsent === "boolean"
          ? { accepted: submission.marketingConsent, ...emailMarketingConsent }
          : undefined,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return Response.json({ ok: true });
    return Response.json({ error: "Richiesta non inviata." }, { status: response.status === 400 ? 400 : 503 });
  } catch (error) {
    const status = error instanceof SyntaxError ? 400 : 503;
    return Response.json({ error: "Richiesta non inviata." }, { status });
  }
}
