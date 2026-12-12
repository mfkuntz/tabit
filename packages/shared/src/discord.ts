/** The PWA's icon; undefined (webhook's own avatar) without a public PWA URL. */
function getAvatarUrl(): string | undefined {
  const pwaUrl = process.env.NEXT_PUBLIC_PWA_URL;
  if (!pwaUrl?.startsWith("https://")) return undefined;
  return `${pwaUrl.replace(/\/$/, "")}/icon-192x192.png`;
}

export function sendDiscordWebhook(content: string): void {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return;

  const body = {
    content,
    username: "Tab",
    avatar_url: getAvatarUrl(),
  };

  fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch((err) => console.error("Discord webhook failed:", err));
}
