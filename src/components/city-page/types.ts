export interface CityPageCard {
  id: string;
  key: string;
  href: string;
  name: string;
  meta: string;
  priceLabel: string;
  priceValue: string;
  priceUnit: string;
  points: string[];
  imgAlt: string;
  imgW: number;
  imgH: number;
  img: string;
  connectArea: string;
}

export interface CityPageSolution {
  href: string;
  title: string;
  desc: string;
  more: string;
  offer: string;
  button: string;
  img: string;
}

export type MapCentre = [name: string, kind: string, href: string, address: string];

export interface MapLocation {
  n: string;
  ll: [number, number];
  pl: string;
  pv: string;
  pu: string;
  side: string;
  img: string;
  centres: MapCentre[];
}

export type MapStation = [name: string, lat: number, lon: number, major?: number];
export type MapArea = [name: string, lat: number, lon: number, tier: number];
export type MapCity = [name: string, lat: number, lon: number];

export interface CityPageData {
  slug: string;
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogUrl: string;
    canonical: string;
  };
  jsonLd: unknown;
  h1: { before: string; mid: string; em: string };
  breadcrumbCity: string;
  lede: string;
  trustLabel: string;
  trustLogos: string[];
  heroImage: string;
  heroAreas: string[];
  tourAreas: string[];
  drawerAreas: string[];
  teamSizes: string[];
  timelines: string[];
  markets: {
    kicker: string;
    h2: string;
    intro: string;
    fine: string;
    mapLabel: string;
    svgLabel: string;
    mapNote: string;
    mapAll: string;
    metro: boolean;
    mapCap: string;
  };
  cards: CityPageCard[];
  solutions: {
    kicker: string;
    h2: string;
    intro: string;
    items: CityPageSolution[];
    other: { tag: string; title: string; desc: string; offer: string; button: string };
  };
  tour: {
    kicker: string;
    h2: string;
    intro: string;
    contacts: { label: string; href: string; value: string }[];
    formTitle: string;
    formSub: string;
    submit: string;
  };
  reviews: {
    kicker: string;
    h2: string;
    rating: string;
    ratingNote: string;
    quotes: { text: string; name: string; role: string; detail: string }[];
  };
  faq: { kicker: string; h2: string; items: { q: string; a: string }[] };
  mapConsts: { KX: number; KY: number; LON0: number; LAT0: number; KM: number };
  LOC: Record<string, MapLocation>;
  AREAS: MapArea[];
  CITIES: MapCity[];
  METRO: Record<string, { c: string; s: MapStation[] }>;
  svgInner: string;
}
