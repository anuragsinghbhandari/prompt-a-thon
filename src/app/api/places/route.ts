import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  const apiKey = process.env.PLACES_API_KEY;

  if (!apiKey || apiKey === "your_places_api_key_here") {
    // Return mock data for development/testing
    return NextResponse.json({
      id: "mock_place_123",
      name: "The Green Bowl",
      menuKeywords: ["Salad", "Vegan", "Organic", "Smoothies", "Avocado Toast"]
    });
  }

  // TODO: Implement actual Google Places API call here using apiKey
  // e.g., fetch(`https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=500&key=${apiKey}`)
  
  return NextResponse.json({
    id: "mock_place_123",
    name: "The Green Bowl",
    menuKeywords: ["Salad", "Vegan", "Organic", "Smoothies", "Avocado Toast"]
  });
}
