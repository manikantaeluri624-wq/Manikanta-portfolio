import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { ContactInput } from "./contact.schema";

/** Stores one contact message, then emails the project's owner about it. */
export async function saveContactSubmission(data: ContactInput): Promise<{ ok: boolean }> {
  const { name, email, subject, message, trap } = data;
  const id = crypto.randomUUID();

  const { error } = await supabaseAdmin
    .from("contact_submissions")
    .insert({ id, name, email, subject, message });
  if (error) {
    console.error("contact submission not stored:", error.message);
    return { ok: false };
  }
  if (trap) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New message from your portfolio contact form",
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
      replyTo: email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
