import { generateOTP, storeOTP } from "@/lib/otp-store"

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return Response.json({ message: "Email is required" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return Response.json({ message: "Invalid email format" }, { status: 400 })
    }

    const otp = generateOTP()
    storeOTP(email, "", otp)
    console.log(`[OTP] Generated OTP ${otp} for ${email}`)

    return Response.json(
      {
        message: "OTP generated",
        email,
        otp,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error:", error)
    return Response.json({ message: error instanceof Error ? error.message : "An error occurred" }, { status: 500 })
  }
}
