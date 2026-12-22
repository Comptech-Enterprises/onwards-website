import type { Metadata } from "next";
import CityPage from "@/components/city-page/CityPage";
import type { CityPageData } from "@/components/city-page/types";
import raw from "@/data/city-pages/gurgaon.json";

const data = raw as unknown as CityPageData;

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  alternates: { canonical: data.meta.canonical },
  openGraph: {
    title: data.meta.ogTitle,
    description: data.meta.ogDescription,
    url: data.meta.ogUrl,
    siteName: "Onward Workspaces",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data.jsonLd).replace(/</g, "\\u003c") }}
      />
      <CityPage data={data} />
    </>
  );
}
