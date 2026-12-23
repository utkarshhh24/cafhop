// Vercel Serverless Function: GET /api/photo?name=places/.../photos/...&w=1000
// Proxies Google Place Photos so your API key is NEVER exposed in <img> URLs.

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).send("Method not allowed");
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return res.status(503).send("Google Maps API key not configured.");
  }

  const photoName = String(req.query.name || "");
  if (!/^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/.test(photoName)) {
    return res.status(400).send("Invalid photo reference.");
  }

  const width = Math.min(1200, Math.max(200, Number(req.query.w) || 900));
  const googleUrl = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=${width}&key=${encodeURIComponent(
    apiKey
  )}`;

  try {
    const imgRes = await fetch(googleUrl, { redirect: "follow" });
    if (!imgRes.ok) {
      return res.status(imgRes.status).send("Failed to load photo.");
    }

    const contentType = imgRes.headers.get("content-type") || "image/jpeg";
    const buffer = Buffer.from(await imgRes.arrayBuffer());

    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400");
    return res.status(200).send(buffer);
  } catch {
    return res.status(502).send("Photo proxy error.");
  }
};
