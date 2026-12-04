const ROUTES = {
  weather: process.env.WEATHER_API_URL,
  speakbetter: process.env.SPEAKBETTER_API_URL,
  tinyllm: process.env.TINYLLM_API_URL,
  "payment-ocr": process.env.OCR_API_URL,
};

export default async (request, context) => {
  const incoming = new URL(request.url);
  const seg = incoming.pathname.split("/")[2];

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
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ detail: `Backend /api/${seg} unreachable`, error: String(err) }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  const buf = await upstream.arrayBuffer();
  const outHeaders = new Headers(upstream.headers);
  outHeaders.delete("content-encoding");
  outHeaders.delete("content-length");
  outHeaders.delete("transfer-encoding");

  return new Response(buf, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: outHeaders,
  });
};

export const config = {
  path: "/api/*",
};