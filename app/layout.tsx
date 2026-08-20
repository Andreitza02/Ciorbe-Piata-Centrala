import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { restaurant, addressLine } from "@/data/restaurant";

const title = "Ciorbe Piața Centrală | Ciorbe în Galați";
const description = "Ciorbe Piața Centrală — braserie din zona Pieței Centrale, Galați. Găsește locația, meniul și informațiile utile pentru vizită.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Ciorbe Piața Centrală" },
  description,
  keywords: ["Ciorbe Piața Centrală Galați", "ciorbe Galați", "restaurant Galați", "mâncare românească Galați", "ciorbă Galați"],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ro_RO",
    siteName: restaurant.name
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { themeColor: "#c64b2d", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LocalBusiness"],
    name: restaurant.name,
    description,
    url: restaurant.googleMapsLocationUrl,
    hasMap: restaurant.googleMapsLocationUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.street,
      addressLocality: restaurant.address.locality,
      addressCountry: "RO"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.coordinates.latitude,
      longitude: restaurant.coordinates.longitude
    },
    location: { "@type": "Place", name: addressLine }
  };

  // Publish structured opening hours only when they are configured and confirmed.
  if (restaurant.openingHours) {
    Object.assign(structuredData, {
      openingHours: restaurant.openingHours
        .filter((entry) => entry.opens && entry.closes)
        .map((entry) => `${entry.schemaDay} ${entry.opens}-${entry.closes}`)
    });
  }

  return (
    <html lang="ro">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <Script id="voiceflow-chat-widget" strategy="afterInteractive">
          {`(function(d, t) {
            var v = d.createElement(t), s = d.getElementsByTagName(t)[0];
            v.onload = function() {
              window.voiceflow.chat.load({
                verify: { projectID: '6a872f9a6673454f49d409ed' },
                url: 'https://general-runtime.voiceflow.com',
                versionID: 'production',
                voice: { url: 'https://runtime-api.voiceflow.com' },
                assistant: {
                  color: '#c64b2d',
                  launcher: {
                    type: 'label',
                    label: 'Ai întrebări? Scrie-ne!'
                  },
                  spacing: {
                    side: '20px',
                    bottom: '100px'
                  },
                  persistence: 'localStorage'
                }
              });
              window.setTimeout(function() {
                window.voiceflow.chat.proactive.push({
                  type: 'text',
                  payload: { message: 'Bună! Te pot ajuta cu meniul sau locația.' }
                });
              }, 1500);
            };
            v.src = 'https://cdn.voiceflow.com/widget-next/bundle.mjs';
            v.type = 'text/javascript';
            s.parentNode.insertBefore(v, s);
          })(document, 'script');`}
        </Script>
      </body>
    </html>
  );
}
