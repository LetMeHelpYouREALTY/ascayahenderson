import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ReviewsSection from "@/components/sections/ReviewsSection";
import SupportFaqs from "@/components/sections/SupportFaqs";
import ExpertQuote from "@/components/sections/ExpertQuote";
import CtaActions from "@/components/sections/CtaActions";
import OfficeProximity from "@/components/sections/OfficeProximity";
import UniqueInterior from "@/components/sections/UniqueInterior";
import HeadingPhoto from "@/components/sections/HeadingPhoto";
import LeftoverBand from "@/components/sections/LeftoverBand";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMetadata } from "@/lib/seo";
import { getPageDomainConfig } from "@/lib/get-domain-config";
import { ctaPhone, nap } from "@/lib/contact";
import { localMarket, marketStats as stats } from "@/lib/site-config";
import { photoForHeading } from "@/lib/heading-photos";
import { mediaUrl, photos } from "@/lib/media";
import OpenHousesMap from "@/components/sections/OpenHousesMap";
import OfficeRealScout from "@/components/realscout/OfficeRealScout";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getPageDomainConfig();
  const hostname = (await headers()).get("x-domain");
  return pageMetadata({
    path: "/",
    hostname,
    title: `${config.neighborhood} Real Estate | Dr. Jan Duffy, REALTOR®`,
    description: config.description,
    keywords: config.keywords,
  });
}

export default async function Home() {
  const config = await getPageDomainConfig();
  const heroStill = photoForHeading(config.heroHeadline, "/");

  return (
    <main id="main-content">
      <section className="relative bg-slate-900 text-white py-24 md:py-32 overflow-hidden">
        <Image
          src={mediaUrl(heroStill.src)}
          alt={heroStill.alt}
          fill
          priority
          className="object-cover opacity-30"
          sizes="100vw"
        />
        <div className="relative z-10 container mx-auto px-4 text-center">
          {config.ctaBadge && (
            <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full mb-6">
              {config.ctaBadge}
            </span>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {config.heroHeadline}
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto">
            {config.heroSubheadline}
          </p>

          <div className="mb-8 flex justify-center">
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-simple-search agent-encoded-id="${config.realscoutAgentId}"></realscout-simple-search>`,
              }}
            />
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white tabular-nums">
                500+
              </span>
              <span>Transactions Closed</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">Since 2008</span>
              <span>Las Vegas Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white tabular-nums">
                5.0★
              </span>
              <span>Client Rating</span>
            </div>
          </div>
          <div className="mt-8">
            <CtaActions variant="onDark" />
          </div>
        </div>
      </section>
      <div className="container mx-auto px-4">
        <OfficeRealScout />
        <OfficeProximity path="/" />
        <UniqueInterior path="/" />
        <ExpertQuote path="/" />
      </div>

      <section className="py-16 md:py-20 bg-white" data-home-compare="/">
        <div className="container mx-auto px-4 max-w-4xl">
          {config.domain === "ascayahenderson.com" ? (
            <>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
                Where is Ascaya in Henderson?
              </h2>
              <HeadingPhoto
                path="/"
                level="h2"
                photo={{
                  ...photos.henderson,
                  alt: "Henderson hillside homes with mountain views near Ascaya",
                }}
                priority
                heading={"Where is Ascaya in Henderson?"}
              />
              <p className="text-lg text-slate-600 mb-8 text-center">
                Ascaya is a guard-gated community at One Ascaya Blvd, Henderson,
                NV 89012, about 20 minutes from the Las Vegas Strip. Homes and
                homesites follow the hillside, with views from the McCullough
                peaks toward the Strip.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <Link
                  href="/ascaya/canyon-residences"
                  className="rounded-xl border border-slate-200 p-6 hover:border-blue-300"
                >
                  <h3 className="font-bold text-lg mb-2">
                    What are the Canyon Residences?
                  </h3>
                  <p className="text-slate-600 text-sm">
                    51 lock-and-leave condominiums by Blue Heron, on seven
                    terraces inside the gates.
                  </p>
                </Link>
                <Link
                  href="/ascaya/homesites"
                  className="rounded-xl border border-slate-200 p-6 hover:border-blue-300"
                >
                  <h3 className="font-bold text-lg mb-2">
                    What homesites does Ascaya offer?
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Estate lots and 58 Cloud Rock homesites for a custom build,
                    with no build-deadline requirement.
                  </p>
                </Link>
                <Link
                  href="/ascaya/amenities"
                  className="rounded-xl border border-slate-200 p-6 hover:border-blue-300"
                >
                  <h3 className="font-bold text-lg mb-2">
                    What is in the Ascaya clubhouse?
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Dining, fitness, a 50-meter pool, tennis, pickleball, Family
                    Park, and trails.
                  </p>
                </Link>
              </div>
              <p className="mt-6 text-center">
                <Link
                  href="/neighborhoods/ascaya"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Ascaya Henderson guide
                </Link>
              </p>
            </>
          ) : (
            <>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 text-center">
                What we compare first: Summerlin villages vs Henderson parks
              </h2>
              <HeadingPhoto
                path="/"
                level="h2"
                photo={photos.summerlin}
                priority
                heading={
                  "What we compare first: Summerlin villages vs Henderson parks"
                }
              />
              <p className="text-lg text-slate-600 mb-8 text-center">
                Same west-valley start at our office. We pick two contrasting
                pins so you are not averaging the whole valley.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-xl border border-slate-200 p-6">
                  <h3 className="font-bold text-lg mb-2">
                    Summerlin (10–15 min)
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Downtown Summerlin retail, The Trails, then Red Rock
                    trailheads on the same clock.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-6">
                  <h3 className="font-bold text-lg mb-2">
                    Henderson (25–35 min)
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Green Valley street trees vs Inspirada rec campus. One east
                    afternoon, not both plus Summerlin.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-6">
                  <h3 className="font-bold text-lg mb-2">
                    Sun City Summerlin (10–15 min)
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Four rec buildings if the brief is 55+. Anthem is a separate
                    Henderson day.
                  </p>
                </div>
              </div>
            </>
          )}
          <p className="text-sm text-slate-600 mt-8 mb-6 text-center">
            {nap.fullAddress} · Call or text {ctaPhone.display}.
          </p>
          <CtaActions variant="onLight" />
        </div>
      </section>

      <OpenHousesMap />

      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">
              Las Vegas valley market, November 2026 — then we apply it to your
              ZIP
            </h2>
            <HeadingPhoto
              path="/"
              level="h2"
              photo={photos.sellers}
              className="max-w-4xl mx-auto"
              heading={
                "Las Vegas valley market, November 2026 \u2014 then we apply it to your ZIP"
              }
            />
            <p className="text-slate-400">
              Las Vegas valley, {stats.lasVegas.period} · Source:{" "}
              {stats.lasVegas.source}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              {
                value: stats.lasVegas.medianPriceFormatted,
                label: "Median Single-Family Price",
                sub: stats.lasVegas.priceChange,
              },
              {
                value: stats.lasVegas.soldWithin60DaysPct + "%",
                label: "Homes Sold Within 60 Days",
                sub: "",
              },
              {
                value:
                  stats.lasVegas.singleFamilyForSale.toLocaleString("en-US"),
                label: "Single-Family Homes for Sale",
                sub: stats.lasVegas.singleFamilyForSaleChange,
              },
              {
                value: stats.lasVegas.monthsSupply,
                label: "Months of Supply",
                sub: stats.lasVegas.monthsSupplyYearAgo,
              },
            ].map(({ value, label, sub }) => (
              <div key={label} className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-1 tabular-nums">
                  {value}
                </div>
                <div className="text-slate-300 text-sm">{label}</div>
                {sub && (
                  <div className="text-green-400 text-xs mt-1 tabular-nums">
                    {sub}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-slate-300 text-sm max-w-3xl mx-auto mt-8">
            Closer to home: {localMarket.area} had {localMarket.activeListings}{" "}
            homes listed for sale in {localMarket.period} and{" "}
            {localMarket.salesLast12Months} sales over the 12 months ending
            then. Source: {localMarket.source}, {localMarket.period}.
          </p>
          <div className="text-center mt-8">
            <Link
              href="/market-report"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
            >
              Full Las Vegas Market Report
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <LeftoverBand path="/" />
      <ReviewsSection showHeading={false} />
      <SupportFaqs path="/" />
      <LeftoverBand path="/" slot={1} />
      <p className="sr-only">
        {nap.name}. License {nap.license}. Call {ctaPhone.display}.
      </p>
    </main>
  );
}
