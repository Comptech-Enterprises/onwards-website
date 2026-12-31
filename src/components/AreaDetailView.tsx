import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GroupedFaqSection from "@/components/GroupedFaqSection";
import FaqSection from "@/components/FaqSection";
import ClientLogosPanel from "@/components/ClientLogosPanel";
import HeroForm from "@/components/HeroForm";
import AreaWorkspacesSelector from "@/components/AreaWorkspacesSelector";
import AreaSubNav from "@/components/AreaSubNav";
import type { CityData, AreaDetail } from "@/data/locations";
import { getSeo } from "@/data/seo";
import { areaJsonLd } from "@/data/areaJsonLd";

export default function AreaDetailView({ city, area }: { city: CityData; area: AreaDetail }) {
  const seo = getSeo(`${city.basePath}/${area.slug}`);
  const h1 = seo?.h1 ?? area.h1;
  const lede = area.lede ?? area.description;

  const hasClients = (area.clientLogos && area.clientLogos.length > 0) || (area.clients && area.clients.length > 0);
  const hasGroupedFaqs = area.groupedFaqs && area.groupedFaqs.length > 0;
  const jsonLd = areaJsonLd[`${city.basePath}/${area.slug}`];

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <Header alwaysSolid />

      <main className="bg-white min-h-screen text-[#111]">
        {/* Hero */}
        <section className="relative text-white overflow-hidden isolate">
          <Image
            src={area.heroBanner || area.img}
            alt={`Onward Workspaces ${area.name}`}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 480px, (max-width: 1200px) 100vw, 1920px"
            className="object-cover object-center -z-20"
          />
          <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(90deg,rgba(10,10,10,.88) 0%,rgba(10,10,10,.64) 50%,rgba(10,10,10,.3) 100%)" }} />

          <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-7 lg:gap-12 items-center pt-7 pb-10 lg:pt-7 lg:pb-14 min-h-0 lg:min-h-[600px]">
            <nav aria-label="Breadcrumb" className="lg:col-span-2 self-start text-sm text-white/70">
              <ol className="flex flex-wrap gap-1.5 list-none m-0 p-0">
                <li><Link href="/" prefetch={false} className="hover:text-white hover:underline">Home</Link></li>
                <li className="opacity-60 before:content-['/'] before:mr-1.5" />
                <li><Link href={city.basePath} prefetch={false} className="hover:text-white hover:underline">{city.name}</Link></li>
                <li className="opacity-60 before:content-['/'] before:mr-1.5" />
                <li aria-current="page">{area.name}</li>
              </ol>
            </nav>

            <div>
              <h1 className="text-[clamp(34px,4.4vw,60px)] font-bold tracking-[-0.035em] leading-[1.02] text-white mt-2.5 mb-[18px]" style={{ textWrap: "balance" as never }}>
                {h1 || (
                  <>Coworking Space in <span className="text-[#F2561D]">{area.name}</span></>
                )}
              </h1>
              <p className="text-[19px] text-white/85 max-w-[54ch]">
                {lede}
              </p>
              <div className="mt-[26px] flex flex-wrap gap-3">
                <a href="#centres" className="inline-flex items-center justify-center gap-2 min-h-[50px] px-[26px] rounded-full text-base font-semibold bg-[#F2561D] text-white border-[1.5px] border-[#F2561D] hover:bg-[#D4430E] hover:border-[#D4430E] transition-colors">
                  Explore Centres
                </a>
              </div>
            </div>

            <div>
              <HeroForm
                heading={area.slug === "janakpuri" ? "Book a Site Visit" : "Find Your Ideal Workspace"}
                subtitle="Share your requirements. Our team will get in touch."
                cta={area.slug === "janakpuri" ? "Schedule a Visit" : "Request Callback"}
              />
            </div>
          </div>
        </section>

        {/* Sticky sub-nav */}
        <AreaSubNav hasClients={!!hasClients} />

        {/* Centres */}
        <div id="centres">
          <AreaWorkspacesSelector area={area} cityBasePath={city.basePath} />
        </div>

        {/* Client logos - dark panel */}
        {area.clientLogos && area.clientLogos.length > 0 ? (
          <ClientLogosPanel
            logos={area.clientLogos}
            heading={area.clientsHeading}
            subheading={area.clientsSubheading}
            areaName={area.name}
          />
        ) : null}

        {/* Reviews placeholder */}
        <section className="py-9 sm:py-10" id="reviews">
          <div className="max-w-[1240px] mx-auto px-6">
            <div className="flex flex-col gap-1 mb-4">
              <span className="text-[13px] font-bold tracking-[0.08em] uppercase text-[#F2561D]">
                Client Reviews
              </span>
              <h2 className="text-[clamp(26px,3vw,36px)] font-bold text-[#111] tracking-tight leading-[1.08]">
                What Our Clients Say
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
              {[1, 2, 3].map((i) => (
                <figure key={i} className="border-[1.5px] border-dashed border-[#bdbab2] rounded-[18px] p-[22px] bg-white flex flex-col gap-4 m-0">
                  <blockquote className="text-[17px] leading-[1.5] text-[#3d3d3a] m-0">
                    [ADD: member review, one or two sentences]
                  </blockquote>
                  <figcaption className="flex flex-col text-sm">
                    <b>[Name]</b>
                    <span className="text-[#6c6a64]">[Role, Company]</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        {hasGroupedFaqs ? (
          <div id="faq">
            <GroupedFaqSection groups={area.groupedFaqs!} />
          </div>
        ) : area.faqs ? (
          <div id="faq">
            <FaqSection faqs={area.faqs} />
          </div>
        ) : null}

        {/* CTA banner */}
        <section className="bg-[#111] text-white">
          <div className="max-w-[1240px] mx-auto px-6 py-14 flex flex-wrap gap-6 items-center justify-between">
            <div className="flex-1 min-w-[280px] lg:min-w-[440px] flex flex-col gap-2">
              <h2 className="text-[clamp(30px,4vw,44px)] font-bold text-white tracking-tight leading-[1.08]">
                {area.ctaHeading ?? `Visit Our ${area.name} Centres`}
              </h2>
              <p className="text-lg text-white/70">
                {area.ctaDescription ?? "Share your team size and workspace requirements. Our team will help you shortlist the right office and arrange a site visit."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#enquire"
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full text-base font-semibold bg-[#F2561D] text-white border-[1.5px] border-[#F2561D] hover:bg-[#D4430E] hover:border-[#D4430E] transition-colors"
              >
                Connect with Us
              </a>
              <a
                href="https://wa.me/919910668152"
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full text-base font-semibold text-white border-[1.5px] border-white hover:bg-white hover:text-[#111] transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
