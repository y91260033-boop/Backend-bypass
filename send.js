// api/send.js
export default async function handler(req, res) {
  try {
    // Read the webhook from Vercel environment variable
    const WEBHOOK_URL = process.env.WEBHOOK_URL;

    if (!WEBHOOK_URL) {
      return res.status(500).send("❌ Webhook not set");
    }

    // Read message from frontend, or use default
    const body = req.body ? JSON.parse(req.body) : {};
    const message = body.content || "Bypass used 🔥";

    // Send message to Discord webhook
    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: message })
    });

    // Success response
    res.status(200).send("✅ Webhook sent successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Failed to send webhook.");
  }
}