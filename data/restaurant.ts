/**
 * Verified location identity from the supplied Google Maps listing.
 * Fields intentionally left undefined have not been verified and must not be shown as facts.
 */
export const restaurant = {
  name: "Ciorbe Piața Centrală",
  category: "Brasserie",
  address: {
    street: "Strada Movilei",
    locality: "Galați",
    country: "Romania"
  },
  coordinates: {
    latitude: 45.4391567,
    longitude: 28.0480912
  },
  googleMapsFeatureId: "0x40b6df42973e4543:0x7813367fc48b1325",
  googleMapsLocationUrl:
    "https://www.google.com/maps/place/Ciorbe+Piata+Centrala/@45.4397658,28.0493953,18z/data=!4m6!3m5!1s0x40b6df42973e4543:0x7813367fc48b1325!8m2!3d45.4391567!4d28.0480912!16s%2Fg%2F11n58kywvs",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=45.4391567%2C28.0480912",
  // Confirmed by the restaurant contact information supplied on 20 August 2026.
  phone: "0779246723",
  socialLinks: undefined as { facebook?: string; instagram?: string } | undefined,
  // Confirmed program. Keep machine-readable times beside the visitor-facing label for SEO.
  openingHours: [
    { day: "Luni", schemaDay: "Mo", display: "10:00 – 16:00", opens: "10:00", closes: "16:00" },
    { day: "Marți", schemaDay: "Tu", display: "10:00 – 16:00", opens: "10:00", closes: "16:00" },
    { day: "Miercuri", schemaDay: "We", display: "10:00 – 16:00", opens: "10:00", closes: "16:00" },
    { day: "Joi", schemaDay: "Th", display: "10:00 – 16:00", opens: "10:00", closes: "16:00" },
    { day: "Vineri", schemaDay: "Fr", display: "10:00 – 16:00", opens: "10:00", closes: "16:00" },
    { day: "Sâmbătă", schemaDay: "Sa", display: "Închis", opens: undefined, closes: undefined },
    { day: "Duminică", schemaDay: "Su", display: "Închis", opens: undefined, closes: undefined }
  ],
  orderUrl: undefined as string | undefined
} as const;

export const addressLine = `${restaurant.address.street}, ${restaurant.address.locality}, ${restaurant.address.country}`;
