import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Live reviews require an API-issued Places resource name (places/ChIJ...) and
 * server-only key. The Maps feature ID in data/restaurant.ts is intentionally
 * not sent here because it is not a Places API resource name.
 */
export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const resourceName = process.env.GOOGLE_PLACES_RESOURCE_NAME;

  if (!apiKey || !resourceName) {
    return NextResponse.json({ source: "unavailable" }, { status: 503 });
  }

  try {
    const response = await fetch(`https://places.googleapis.com/v1/${resourceName}?languageCode=ro`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews"
      },
      next: { revalidate: 3600 }
    });

    if (!response.ok) throw new Error("Places request failed");
    const place = await response.json();
    return NextResponse.json({
      source: "google",
      rating: place.rating,
      count: place.userRatingCount,
      reviews: (place.reviews ?? []).map((review: { authorAttribution?: { displayName?: string }; rating?: number; text?: { text?: string }; relativePublishTimeDescription?: string }) => ({
        author: review.authorAttribution?.displayName ?? "Client Google",
        rating: review.rating ?? 0,
        text: review.text?.text ?? "",
        relativeTime: review.relativePublishTimeDescription ?? ""
      }))
    });
  } catch {
    return NextResponse.json({ source: "unavailable" }, { status: 502 });
  }
}
