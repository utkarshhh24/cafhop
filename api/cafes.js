// Vercel Serverless Function: GET /api/cafes?city=mumbai&q=...&max=12
// Calls Google Places API (New) using process.env.GOOGLE_MAPS_API_KEY
// so your API key stays 100% hidden from users and GitHub.

const CITY_NAMES = {
  mumbai: "Mumbai",
  delhi: "Delhi NCR",
  bengaluru: "Bengaluru",
  pune: "Pune",
  hyderabad: "Hyderabad",
  jaipur: "Jaipur",
  chennai: "Chennai",
  kolkata: "Kolkata",
};

const SPECIALTY_LABELS = {
  coffee: "Specialty Coffee",
  tea: "Tea & Chai",
  bakery: "Bakery & Desserts",
  brunch: "Meals & Brunch",
};

function mapPriceLevel(priceLevel) {
  if (priceLevel === "PRICE_LEVEL_INEXPENSIVE") {
    return { budget: "budget", priceLabel: "₹ · Budget-friendly" };
  }
  if (priceLevel === "PRICE_LEVEL_MODERATE") {
    return { budget: "mid", priceLabel: "₹₹ · Moderate" };
  }
  if (
    priceLevel === "PRICE_LEVEL_EXPENSIVE" ||
    priceLevel === "PRICE_LEVEL_VERY_EXPENSIVE"
  ) {
    return { budget: "premium", priceLabel: "₹₹₹ · Upscale" };
  }
  return { budget: "mid", priceLabel: "₹₹ · Mid-range (est.)" };
}

function inferTagsFromText(text) {
  const t = String(text || "").toLowerCase();

  const vibes = new Set();
  if (/(wifi|wi-fi|laptop|work|study|outlet|plug|remote)/.test(t)) vibes.add("work");
  if (/(aesthetic|instagram|photogenic|decor|interior|vibe|pretty)/.test(t)) vibes.add("aesthetic");
  if (/(friends|group|hangout|lively|fun|adda|chatter)/.test(t)) vibes.add("hangout");
  if (/(cozy|date|romantic|intimate|quiet|warm)/.test(t)) vibes.add("date");
  if (vibes.size === 0) vibes.add("hangout");

  const specialties = new Set();
  if (/(coffee|espresso|latte|brew|roast|cappuccino|americano)/.test(t)) specialties.add("coffee");
  if (/(tea|chai|matcha|infusion)/.test(t)) specialties.add("tea");
  if (/(bakery|croissant|cake|dessert|pastry|brownie|cookie|pie|bake)/.test(t)) specialties.add("bakery");
  if (/(brunch|breakfast|pizza|pasta|sandwich|toast|food|meal|pancake)/.test(t)) specialties.add("brunch");
  if (specialties.size === 0) specialties.add("coffee");

  const seatings = new Set();
  if (/(rooftop|terrace|sky|view)/.test(t)) seatings.add("rooftop");
  if (/(garden|outdoor|courtyard|patio|lawn|open air|open-air)/.test(t)) seatings.add("outdoor");
  if (/(indoor|ac|air condition|inside|calm)/.test(t) || seatings.size === 0) seatings.add("indoor");

  return {
    vibes: Array.from(vibes),
    specialties: Array.from(specialties),
    seatings: Array.from(seatings),
  };
}

function normalizePlace(place, cityId, cityName) {
  const displayName = place.displayName?.text || "Unnamed Cafe";
  const editorial = place.editorialSummary?.text || "";
  const reviews = Array.isArray(place.reviews) ? place.reviews : [];

  const combinedText = [
    displayName,
    editorial,
    ...reviews.map((r) => r.text?.text || r.originalText?.text || ""),
  ].join(" ");

  const inferred = inferTagsFromText(combinedText);
  const { budget, priceLabel } = mapPriceLevel(place.priceLevel);

  const images =
    Array.isArray(place.photos) && place.photos.length > 0
      ? place.photos
          .slice(0, 6)
          .map((p) => `/api/photo?name=${encodeURIComponent(p.name)}&w=1000`)
      : [];

  const firstReviewText = reviews[0]?.text?.text || reviews[0]?.originalText?.text || "";
  const briefReview = editorial
    ? editorial
    : firstReviewText
      ? `${firstReviewText.slice(0, 155)}${firstReviewText.length > 155 ? "..." : ""}`
      : `Popular cafe in ${cityName}. Open Maps for directions, timings, and latest updates.`;

  const detailedReview = [];
  if (editorial) detailedReview.push(editorial);
  reviews.slice(0, 3).forEach((rev) => {
    const text = rev.text?.text || rev.originalText?.text || "";
    if (text) {
      const author = rev.authorAttribution?.displayName || "Visitor";
      const stars = rev.rating ? ` (${rev.rating}★)` : "";
      detailedReview.push(`“${text.trim()}” — ${author}${stars}`);
    }
  });
  if (detailedReview.length === 0) {
    detailedReview.push(
      "No written visitor reviews are available yet. Tap 'Open in Maps' below to view photos and recent updates."
    );
  }

  const weekdayDesc = place.regularOpeningHours?.weekdayDescriptions?.[0] || "See Maps";
  const address = place.formattedAddress || cityName;
  const neighborhood = address.split(",").slice(0, 2).join(", ");

  return {
    id: `g-${place.id}`,
    name: displayName,
    city: cityId,
    cityName,
    neighborhood,
    address,
    rating: typeof place.rating === "number" ? place.rating : 4.2,
    userRatingCount: place.userRatingCount || 0,
    budget,
    priceLabel,
    vibes: inferred.vibes,
    specialties: inferred.specialties,
    seatings: inferred.seatings,
    wifi: inferred.vibes.includes("work"),
    plugPoints: inferred.vibes.includes("work"),
    timings: weekdayDesc.replace(/^[A-Za-z]+:\s*/, ""),
    images,
    briefReview,
    detailedReview,
    highlights: [
      place.userRatingCount
        ? `${place.userRatingCount.toLocaleString("en-IN")} Reviews`
        : "Featured Spot",
      ...inferred.specialties.slice(0, 2).map((s) => SPECIALTY_LABELS[s]),
    ],
    mapsUrl:
      place.googleMapsUri ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${displayName}, ${neighborhood}, ${cityName}`
      )}`,
    googlePhotosUrl: `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(
      `${displayName} ${cityName} cafe photos`
    )}`,
    source: "google",
  };
}

async function fetchPlacePhotos(placeId, apiKey) {
  if (!placeId) return [];
  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "photos",
        },
      }
    );
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data.photos) ? data.photos : [];
  } catch {
    return [];
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  // Lightweight status check endpoint: GET /api/cafes?status=1
  if (req.query.status === "1") {
    return res.status(200).json({ configured: Boolean(apiKey) });
  }

  if (!apiKey) {
    return res.status(200).json({
      configured: false,
      cafes: [],
      message: "GOOGLE_MAPS_API_KEY is not set in Vercel Environment Variables yet.",
    });
  }

  const cityId = String(req.query.city || "mumbai").toLowerCase();
  const cityName = CITY_NAMES[cityId] || String(req.query.city || "India");
  const textQuery = String(req.query.q || `best cafes in ${cityName}, India`).slice(0, 200);
  const pageSize = Math.min(20, Math.max(1, Number(req.query.max) || 20));
  const pageToken = req.query.pageToken ? String(req.query.pageToken) : undefined;

  const fieldMask = [
    "places.id",
    "places.displayName",
    "places.formattedAddress",
    "places.rating",
    "places.userRatingCount",
    "places.priceLevel",
    "places.photos",
    "places.reviews",
    "places.editorialSummary",
    "places.regularOpeningHours",
    "places.googleMapsUri",
    "nextPageToken",
  ].join(",");

  const body = {
    textQuery,
    includedType: "cafe",
    pageSize,
  };
  if (pageToken) {
    body.pageToken = pageToken;
  }

  try {
    const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": fieldMask,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({
        configured: true,
        error: "Unable to load cafe listings right now.",
        details: errText.slice(0, 400),
      });
    }

    const data = await response.json();
    // Text Search can omit photo references for some listings. Ask Place Details
    // for photos only for those cafes, and keep search results if that lookup fails.
    const cafes = await Promise.all(
      (data.places || []).map(async (place) => {
        if (!Array.isArray(place.photos) || place.photos.length === 0) {
          const photos = await fetchPlacePhotos(place.id, apiKey);
          if (photos.length) place.photos = photos;
        }
        return normalizePlace(place, cityId, cityName);
      })
    );

    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
    return res.status(200).json({
      configured: true,
      cafes,
      nextPageToken: data.nextPageToken || null,
    });
  } catch (err) {
    return res.status(500).json({
      configured: true,
      error: "Failed to query Google Places API.",
      details: err.message,
    });
  }
};
