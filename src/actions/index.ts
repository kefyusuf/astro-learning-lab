import { defineAction } from "astro:actions";
import { FEEDBACK_WEBHOOK_URL } from "astro:env/server";
import { deliverFeedback } from "../lib/feedback-delivery";
import { feedbackSchema } from "../lib/feedback-schema";

/**
 * FEEDBACK_WEBHOOK_URL comes from the typed astro:env schema
 * (server context, secret access): validated at build time, never
 * bundled for the browser - enforced by the schema, not by convention.
 *
 * The handler reports the delivery outcome truthfully (see
 * src/lib/feedback-delivery.ts): demo-mode validation is labelled
 * `validated_only`, a non-2xx/timed-out webhook is `delivery_failed`,
 * never a blanket "received". Logs carry topic + outcome only - the
 * submitter's email is personal data and does not belong in logs.
 */
export const server = {
  feedback: defineAction({
    accept: "form",
    input: feedbackSchema,
    handler: async (input) => {
      const delivery = await deliverFeedback(input, FEEDBACK_WEBHOOK_URL);
      console.log(`[feedback] topic=${input.topic} delivery=${delivery}`);
      return {
        received: true as const,
        delivery,
        topic: input.topic,
      };
    },
  }),
};
