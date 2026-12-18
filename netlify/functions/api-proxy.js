const ROUTES = {
  weather: process.env.WEATHER_API_URL,
  speakbetter: process.env.SPEAKBETTER_API_URL,
  tinyllm: process.env.TINYLLM_API_URL,
  "payment-ocr": process.env.OCR_API_URL,
};

const MAX_CONTACT_MESSAGE = 3500;

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function handleContact(request) {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const reason = cleanText(body.reason, 200);
  const message = cleanText(body.message, MAX_CONTACT_MESSAGE);
  const phone = cleanText(body.phone, 20).replace(/\D/g, "");

  if (!message) {
    return new Response(JSON.stringify({ ok: false, error: "Message is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (body.phone && !/^[6-9]\d{9}$/.test(phone)) {
    return new Response(JSON.stringify({ ok: false, error: "Invalid WhatsApp number" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[contact] Telegram environment variables are not configured");
    return new Response(JSON.stringify({ ok: false, error: "Not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const lines = [
    "New enquiry from your website",
    "",
    `Reason: ${reason || "Not specified"}`,
    `Message: ${message}`,
    `WhatsApp: ${phone || "Not provided"}`,
    `Received: ${new Date().toISOString()}`,
  ];

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n").slice(0, 4096) }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("[contact] Telegram sendMessage failed:", response.status);
      return new Response(JSON.stringify({ ok: false, error: "Delivery failed" }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("[contact] Telegram request failed:", error.name);
    return new Response(JSON.stringify({ ok: false, error: "Delivery failed" }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export default async (request, context) => {
  const incoming = new URL(request.url);
  const seg = incoming.pathname.split("/")[2];

  console.log('[Proxy] Request:', request.method, incoming.pathname);
  console.log('[Proxy] Cookie header:', request.headers.get('cookie')?.substring(0, 100));

  if (seg === "contact") {
    return handleContact(request);
  }

  if (seg === "download-resume") {
    return new Response(JSON.stringify({ detail: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  const backend = ROUTES[seg];

  if (!backend) {
    return new Response(
      JSON.stringify({ detail: `No backend configured for /api/${seg}` }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const subPath = incoming.pathname.replace(new RegExp(`^/api/${seg}`), "") || "/";
  const target = `${backend.replace(/\/$/, "")}${subPath}${incoming.search}`;

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("connection");

  const hasBody = request.method !== "GET" && request.method !== "HEAD";

  let upstream;
  try {
    upstream = await fetch(target, {
      method: request.method,
      headers,
      body: hasBody ? request.body : undefined,
      duplex: "half",
      credentials: "include", // Forward cookies
    });
  } catch (err) {
    console.error('[Proxy] Backend unreachable:', err);
    return new Response(
      JSON.stringify({ detail: `Backend /api/${seg} unreachable`, error: String(err) }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  console.log('[Proxy] Backend response:', upstream.status);
  console.log('[Proxy] Set-Cookie headers:', upstream.headers.getSetCookie());

  const buf = await upstream.arrayBuffer();
  const outHeaders = new Headers(upstream.headers);
  outHeaders.delete("content-encoding");
  outHeaders.delete("content-length");
  outHeaders.delete("transfer-encoding");
  
  // Forward set-cookie headers from backend
  const setCookieHeaders = upstream.headers.getSetCookie();
  if (setCookieHeaders.length > 0) {
    outHeaders.delete("set-cookie");
    for (const cookie of setCookieHeaders) {
      outHeaders.append("set-cookie", cookie);
    }
  }

  return new Response(buf, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: outHeaders,
  });
};

export const config = {
  path: "/api/*",
};