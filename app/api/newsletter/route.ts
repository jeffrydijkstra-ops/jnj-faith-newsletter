import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 })
    }

    const supabase = await createClient()

    // Insert email into newsletter_emails table
    const { data, error } = await supabase
      .from("newsletter_emails")
      .insert([{ email: email.toLowerCase().trim() }])
      .select()

    if (error) {
      // Handle duplicate email error
      if (error.code === "23505") {
        return NextResponse.json({ error: "Email already subscribed" }, { status: 409 })
      }

      console.error("Newsletter signup error:", error)
      return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 })
    }

    return NextResponse.json({ message: "Successfully subscribed!", data }, { status: 201 })
  } catch (error) {
    console.error("Newsletter API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
