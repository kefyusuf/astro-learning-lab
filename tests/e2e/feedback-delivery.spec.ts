import { expect, test } from "@playwright/test";
import {
  deliverFeedback,
  type FeedbackFetcher,
} from "../../src/lib/feedback-delivery";

/**
 * Deterministic delivery-semantics checks with a stub receiver.
 * No real submissions, personal data, or third-party webhook calls:
 * the fetcher is injected and synthetic input only. (This spec runs
 * in the Playwright harness for its TypeScript pipeline; it makes no
 * browser requests.)
 */
const input = {
  email: "stub@example.com",
  topic: "general",
  message: "Synthetic stub-receiver test message.",
};

const okFetch: FeedbackFetcher = async () => ({ ok: true, status: 200 });
const failFetch: FeedbackFetcher = async () => ({ ok: false, status: 500 });
const throwFetch: FeedbackFetcher = async () => {
  throw new Error("ECONNREFUSED (stub)");
};
const timeoutFetch: FeedbackFetcher = async (_url, init) => {
  if (init.signal?.aborted) throw new DOMException("aborted", "AbortError");
  throw new DOMException("The operation timed out.", "TimeoutError");
};

test("configured receiver answering 2xx -> delivered", async () => {
  await expect(
    deliverFeedback(input, "http://127.0.0.1:9/stub", okFetch),
  ).resolves.toBe("delivered");
});

test("configured receiver answering non-2xx -> delivery_failed", async () => {
  await expect(
    deliverFeedback(input, "http://127.0.0.1:9/stub", failFetch),
  ).resolves.toBe("delivery_failed");
});

test("configured receiver unreachable -> delivery_failed", async () => {
  await expect(
    deliverFeedback(input, "http://127.0.0.1:9/stub", throwFetch),
  ).resolves.toBe("delivery_failed");
});

test("configured receiver timing out -> delivery_failed", async () => {
  await expect(
    deliverFeedback(input, "http://127.0.0.1:9/stub", timeoutFetch),
  ).resolves.toBe("delivery_failed");
});

test("no receiver configured -> validated_only (demo mode)", async () => {
  await expect(deliverFeedback(input, undefined, okFetch)).resolves.toBe(
    "validated_only",
  );
  await expect(deliverFeedback(input, "", okFetch)).resolves.toBe(
    "validated_only",
  );
});
