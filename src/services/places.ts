/**
 * Module to interact with Google Maps Platform Places API.
 */

export interface RestaurantContext {
  id: string;
  name: string;
  menuKeywords: string[];
}

/**
 * Fetches current restaurant context based on user location via Places API.
 * Uses mock data if API key is not provided.
 * @param lat Latitude
 * @param lng Longitude
 * @returns {Promise<RestaurantContext | null>} A promise resolving to the restaurant context.
 */
export async function getCurrentRestaurant(lat: number, lng: number): Promise<RestaurantContext | null> {
  try {
    const res = await fetch(`/api/places?lat=${lat}&lng=${lng}`);
    if (!res.ok) throw new Error("Failed to fetch places");
    return await res.json();
  } catch (error) {
    console.error("Error fetching restaurant from API", error);
    return null;
  }
}
