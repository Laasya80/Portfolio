import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact.schema";

/** Saves a contact form message to Supabase. */
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { name, email, subject, message } = data;
    const id = crypto.randomUUID();
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin
        .from("contact_messages")
        .insert({ id, name, email, subject, message });
      if (error) {
        console.error("contact message not saved:", error.message);
        return { ok: false };
      }
      return { ok: true };
    } catch (err) {
      console.error("contact message error:", err);
      return { ok: false };
    }
  });
