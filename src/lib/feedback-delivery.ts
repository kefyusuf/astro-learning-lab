/**
 * Feedback delivery semantics - kept pure and fetch-injectable so the
 * three outcomes are deterministically testable with a stub receiver.
 *
 * - `delivered`:       a webhook URL is configured and it answered 2xx.
 * - `validated_only`:  no webhook is configured (demo mode). The input
 *                      was validated, but nothing was sent anywhere.
 * - `delivery_failed`: a webhook is configured but answered non-2xx,
 *                      timed out, or could not be reached.
 *
 * The UI must not claim "received" for the last two: validated is not
 * delivered. No durable queue by design (learning example, see
 * docs/architecture/security.md) - a failed delivery is reported to
 * the user so they can retry, never silently swallowed as success.
 */
export type FeedbackDeliveryOutcome =
  "delivered" | "validated_only" | "delivery_failed";

export interface FeedbackInput {
  email: string;
  topic: string;
  message: string;
}

export type FeedbackFetcher = (
  url: string,
  init: RequestInit,
) => Promise<Pick<Response, "ok" | "status">>;

export async function deliverFeedback(
  input: FeedbackInput,
  webhookUrl: string | undefined,
  fetchFn: FeedbackFetcher = fetch,
  timeoutMs = 3000,
): Promise<FeedbackDeliveryOutcome> {
  if (!webhookUrl) return "validated_only";
  try {
    const response = await fetchFn(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "feedback", ...input }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    return response.ok ? "delivered" : "delivery_failed";
  } catch {
    // Timeout (AbortError) or network failure: same user-visible truth.
    return "delivery_failed";
  }
}
