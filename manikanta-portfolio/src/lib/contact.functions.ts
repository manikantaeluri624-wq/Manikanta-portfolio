import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";
import { saveContactSubmission } from "./contact.server";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => saveContactSubmission(data));
