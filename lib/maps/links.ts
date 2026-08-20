import { restaurant } from "@/data/restaurant";

export const mapLinks = {
  exactGoogleMaps: restaurant.googleMapsLocationUrl,
  directions: restaurant.directionsUrl,
  openStreetMap: `https://www.openstreetmap.org/?mlat=${restaurant.coordinates.latitude}&mlon=${restaurant.coordinates.longitude}#map=18/${restaurant.coordinates.latitude}/${restaurant.coordinates.longitude}`
};
