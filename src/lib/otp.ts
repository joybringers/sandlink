import { randomInt } from "crypto";

export function generateOtp(): string {
  return String(1000 + randomInt(9000)).padStart(4, "0");
}

export async function sendOtpSms(phone: string, code: string): Promise<void> {
  const apiKey = process.env.TERMII_API_KEY;
  const senderId = process.env.TERMII_SENDER_ID ?? "SandLink";

  if (!apiKey) {
    // Dev mode: log the code instead of sending
    console.log(`\n[OTP DEV] Phone: +234${phone.slice(-10)}  Code: ${code}\n`);
    return;
  }

  // Normalise to international format without leading +
  const to = phone.startsWith("0") ? "234" + phone.slice(1) : phone.replace(/^\+/, "");

  const baseUrl = (process.env.TERMII_BASE_URL ?? "https://api.ng.termii.com").replace(/\/+$/, "");

  const res = await fetch(`${baseUrl}/api/sms/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      to,
      from: senderId,
      sms: `Your SandLink code is ${code}. It expires in 10 minutes. Do not share it.`,
      type: "plain",
      channel: process.env.TERMII_CHANNEL ?? "generic",
      api_key: apiKey,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Termii error (${res.status}): ${text}`);
  }
}
