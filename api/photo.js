// Vercel Serverless Function: GET /api/photo?name=places/.../photos/...&w=1000
// Safely proxies Place Photos so the API key stays hidden and images load reliably.

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).send("Method not allowed");
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return res.status(503).send("Photo service not configured.");
  }

  const photoName = String(req.query.name || "").trim();
  if (
    !photoName.startsWith("places/") ||
    !photoName.includes("/photos/") ||
    photoName.includes("..") ||
    !/^places\/[A-Za-z0-9_.:+-]+\/photos\/[A-Za-z0-9_.:+-]+$/.test(photoName)
  ) {
    return res.status(400).send("Invalid photo reference.");
  }

  const width = Math.min(1200, Math.max(200, Number(req.query.w) || 900));
  const metaUrl = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=${width}&skipHttpRedirect=true&key=${encodeURIComponent(
    apiKey
  )}`;

  try {
    // 1. Resolve the direct photo URI via skipHttpRedirect=true (more reliable on serverless)
    const metaRes = await fetch(metaUrl);
    if (!metaRes.ok) {
      return res.status(metaRes.status).send("Failed to resolve photo.");
    }

    const meta = await metaRes.json();
    const directUrl = meta && meta.photoUri ? meta.photoUri : null;
    if (!directUrl) {
      return res.status(404).send("Photo URL unavailable.");
    }

    // 2. Fetch and stream the image with edge caching
    const imgRes = await fetch(directUrl);
    if (!imgRes.ok) {
      return res.status(302).setHeader("Location", directUrl).end();
    }

    const contentType = imgRes.headers.get("content-type") || "image/jpeg";
    const buffer = Buffer.from(await imgRes.arrayBuffer());

    res.setHeader("Content-Type", contentType);
    res.setHeader(
      "Cache-Control",
      "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400"
    );
    return res.status(200).send(buffer);
  } catch {
    return res.status(502).send("Photo proxy error.");
  }
};
