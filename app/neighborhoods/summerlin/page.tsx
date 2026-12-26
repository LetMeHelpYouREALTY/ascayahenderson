import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CtaActions from "@/components/sections/CtaActions";
import HeadingPhoto from "@/components/sections/HeadingPhoto";
import OfficeProximity from "@/components/sections/OfficeProximity";
import UniqueInterior from "@/components/sections/UniqueInterior";
import NamedCampuses from "@/components/sections/NamedCampuses";
import NeighborhoodCommute from "@/components/sections/NeighborhoodCommute";
import NeighborhoodAmenities from "@/components/sections/NeighborhoodAmenities";
import CommunityHighlights from "@/components/sections/CommunityHighlights";
import NeighborhoodLifestyle from "@/components/sections/NeighborhoodLifestyle";
import NeighborhoodFaqs from "@/components/sections/NeighborhoodFaqs";
import ExpertQuote from "@/components/sections/ExpertQuote";
import LeftoverBand from "@/components/sections/LeftoverBand";
import RealScoutSearch from "@/components/realscout/RealScoutSearch";

import SchemaScript from "@/components/SchemaScript";
import {
  generateBreadcrumbSchema,
  generateNeighborhoodSchema,
  combineSchemas,
} from "@/lib/schema";
import OfficeRealScout from "@/components/realscout/OfficeRealScout";

export const metadata: Metadata = pageMetadata({
  path: "/neighborhoods/summerlin",
  title:
    "Berkshire Hathaway HomeServices Summerlin | Las Vegas Luxury Real Estate",
  description:
    "Find Summerlin homes with Berkshire Hathaway HomeServices Nevada Properties. Downtown Summerlin and Red Rock trailheads are 10–15 minutes from our office. Call (702) 500-1955.",
  keywords: [
    "Berkshire Hathaway HomeServices Summerlin",
    "Summerlin homes for sale",
    "Summerlin real estate agent",
    "Summerlin Las Vegas",
    "luxury homes Summerlin",
  ],
});

// Breadcrumb items for this page
const breadcrumbs = [
  { name: "Home", url: "/" },
  { name: "Neighborhoods", url: "/neighborhoods" },
  { name: "Summerlin", url: "/neighborhoods/summerlin" },
];

// Combined page schemas (FAQ JSON-LD lives in NeighborhoodFaqs)
const pageSchemas = combineSchemas(
  generateBreadcrumbSchema(breadcrumbs),
  generateNeighborhoodSchema({
    name: "Summerlin",
    slug: "summerlin",
    description:
      "Howard Hughes 22,500-acre west-valley plat with Red Rock Canyon trailheads, 150+ parks, named campuses such as Palo Verde High School, and published list bands from $400K to $10M+.",
    latitude: 36.1672,
    longitude: -115.331,
    containedIn: "Las Vegas",
  }),
);

export default function SummerlinPage() {
  return (
    <>
      {/* Combined JSON-LD Schema: Breadcrumb + Place */}
      <SchemaScript schema={pageSchemas} id="summerlin-schema" />
      <main id="main-content" className="pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Berkshire Hathaway HomeServices Summerlin
            </h1>
            <HeadingPhoto
              path="/neighborhoods/summerlin"
              heading={"Berkshire Hathaway HomeServices Summerlin"}
            />

            <p className="text-xl text-slate-600">
              Downtown Summerlin and Red Rock trailheads share a 10–15 minute
              clock from our office with Dr. Jan Duffy at{" "}
              <strong>Berkshire Hathaway HomeServices</strong> Nevada
              Properties.
            </p>
            <div className="mt-8">
              <CtaActions variant="onLight" />
            </div>
            <div className="mt-8">
              <RealScoutSearch />
            </div>
          </div>
          <OfficeRealScout />

          <OfficeProximity path="/neighborhoods/summerlin" />
          <UniqueInterior path="/neighborhoods/summerlin" />
          <LeftoverBand path="/neighborhoods/summerlin" />

          {/* Market Stats */}
          <section
            className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto"
            data-market-snapshot="/neighborhoods/summerlin"
          >
            <h2 className="scroll-mt-32 text-2xl font-bold mb-2 text-center">
              Summerlin home sales by ZIP code, November 2026
            </h2>
            <p className="text-slate-400 text-sm text-center mb-8">
              Median sale price · Source: Rechat market data, November 2026
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$444,944</div>
                <div className="text-slate-300 text-sm">ZIP 89134 (Summerlin North)</div>
                <div className="text-slate-400 text-xs mt-1">38 sold · 45 days on market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$1,000,000</div>
                <div className="text-slate-300 text-sm">ZIP 89135 (Summerlin South)</div>
                <div className="text-slate-400 text-xs mt-1">35 sold · 45 days on market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$730,000</div>
                <div className="text-slate-300 text-sm">ZIP 89138 (Summerlin West)</div>
                <div className="text-slate-400 text-xs mt-1">43 sold · 42 days on market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">$785,000</div>
                <div className="text-slate-300 text-sm">ZIP 89144 (Central Summerlin)</div>
                <div className="text-slate-400 text-xs mt-1">11 sold · 47 days on market</div>
              </div>
            </div>
            <p className="text-slate-300 text-sm text-center max-w-3xl mx-auto mt-8">
              Summerlin&apos;s boundary does not match these ZIP codes exactly.
            </p>
          </section>

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <NeighborhoodLifestyle path="/neighborhoods/summerlin" />
              <p>
                When homebuyers compare Las Vegas master-planned communities,{" "}
                <strong>Summerlin</strong> is the Howard Hughes 22,500-acre
                west-valley plat. As a{" "}
                <strong>Berkshire Hathaway HomeServices</strong>
                agent specializing in Summerlin real estate, Dr. Jan Duffy times
                village tours from our office so you compare The Trails, Downtown
                Summerlin, and Red Rock trailheads on the same clock.
              </p>
              <p>
                Developed by The Howard Hughes Corporation since 1990, Summerlin
                spans 22,500 acres along the western rim of the Las Vegas
                Valley. Red Rock Canyon trailheads sit on the same west clock as
                the villages — hiking and bike paths minutes from listing
                streets. With over 150 parks, 150 miles of trails, and nine golf
                courses, we compare acreage and drive time from our office, not a
                slogan.
              </p>
              <p>
                <strong>
                  Berkshire Hathaway HomeServices Nevada Properties
                </strong>{" "}
                has deep roots in Summerlin, and our agents understand the
                nuances of each village—from the parks and recreation amenities
                of The Paseos parks to The Ridges estate streets. Affinity condo
                square footage and Red Rock Country Club custom lots are
                separate files. BHHS maps both from our office.
              </p>

              <CommunityHighlights path="/neighborhoods/summerlin" />

              <NamedCampuses path="/neighborhoods/summerlin" />

              <NeighborhoodCommute path="/neighborhoods/summerlin" />

              <NeighborhoodAmenities path="/neighborhoods/summerlin" />

              <p className="mt-8">
                In November 2026 the median sale price was $444,944 in ZIP 89134 (Summerlin North), $1,000,000 in ZIP 89135 (Summerlin South), $730,000 in ZIP 89138 (Summerlin West) and $785,000 in ZIP 89144, with 127 homes sold across the four ZIP codes. Source: Rechat market data, November 2026. For the whole Las Vegas Valley, Las Vegas REALTORS® reported a $476,000 single-family median for November 2026, down 2.7% from a year earlier, with nearly a 7-month supply of homes.
              </p>
              <p>
                Working with a <strong>Berkshire Hathaway HomeServices</strong>{" "}
                agent gives you access to listings before they hit the market
                and offer math written at our office. Dr. Jan Duffy
                has been serving Summerlin since 2008 — which streets have
                mountain views and which builder rows we register first are desk
                facts, not a search screenshot.
              </p>
            </div>
          </section>

          <ExpertQuote path="/neighborhoods/summerlin" />

          <NeighborhoodFaqs path="/neighborhoods/summerlin" />

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Book a Red Rock and Trails loop from our office
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Tour Red Rock trailheads and Summerlin villages with Dr. Jan
              Duffy. Same-day showings start 10–15 minutes from our office.
            </p>
            <CtaActions variant="onDark" />
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>
    </>
  );
}
