"use server"

import { createClient } from "@/lib/supabase/server"
import { type ActionResult, error, success } from "./utils"
import { newsletterSchema } from "./schema"

export const subscribe = async (email: string): Promise<ActionResult<string>> => {
  const parsed = newsletterSchema.safeParse({ email })

  if (!parsed.success) {
    return error(parsed.error.message)
  }

  try {
    const supabase = await createClient()

    // Insert email into newsletter_emails table
    const { data, error: supabaseError } = await supabase
      .from("newsletter_emails")
      .insert([{ email: parsed.data.email.toLowerCase().trim() }])
      .select()

    if (supabaseError) {
      // Handle duplicate email error
      if (supabaseError.code === "23505") {
        return success("Email is already subscribed")
      }

      console.error("[v0] Newsletter signup error:", supabaseError)
      return error("Failed to subscribe to newsletter")
    }

    console.log("[v0] Newsletter signup successful:", data)
    return success("Thank you for joining our community!")
  } catch (err) {
    console.error("[v0] Newsletter subscription error:", err)
    return error(err instanceof Error ? err.message : "Error subscribing to newsletter")
  }
}

export const getDemoState = async () => {
  return false // No longer in demo mode since we're using Supabase
}
