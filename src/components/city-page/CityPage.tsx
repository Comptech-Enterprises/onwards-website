import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CityLeadForm from "./CityLeadForm";
import CityMap from "./CityMap";
import EnquiryDrawer from "./EnquiryDrawer";
import SolsNav from "./SolsNav";
import SubNav from "./SubNav";
import type { CityPageData } from "./types";
import "./cityPage.css";

const PHONE_HREF = "tel:9910668152";
const PHONE_LABEL = "99106 68152";

const LOGOS: Record<string, { src: string; ext: string; w: number }> = {
  Accenture: { src: "accenture", ext: "webp", w: 331 },
  Lenskart: { src: "lenskart", ext: "png", w: 622 },
  "DP World": { src: "dp-world", ext: "png", w: 388 },
  Thermax: { src: "thermax", ext: "png", w: 71 },
  Nuvama: { src: "nuvama", ext: "jpg", w: 520 },
  PFC: { src: "pfc", ext: "jpg", w: 120 },
  "Knight Frank": { src: "knight-frank", ext: "png", w: 300 },
  Neo: { src: "neo", ext: "png", w: 120 },
};

export default function CityPage({ data }: { data: CityPageData }) {
  const { h1, markets, solutions, tour, reviews, faq } = data;

  return (
    <>
      <Header />
      <main className="cp" id="main">
        <section className="hero" aria-labelledby="h1">
          <Image
            className="hero-bg"
            src={data.heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={70}
          />
          <div className="wrap">
            <nav className="crumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/locations">Locations</Link>
                </li>
                <li aria-current="page">{data.breadcrumbCity}</li>
              </ol>
            </nav>
            <div>
              <h1 id="h1">
                {h1.before}
                <br className="dbr" />
                {h1.mid}
                <em>{h1.em}</em>
              </h1>
              <p className="lede">{data.lede}</p>
              <div className="trust" aria-label="Trusted by leading companies">
                <p className="trust-l">{data.trustLabel}</p>
                <ul className="trust-r">
                  {data.trustLogos.map((name) => {
                    const logo = LOGOS[name];
                    return (
                      <li key={name}>
                        {logo && (
                          <Image
                            src={`/logos/city-hero/${logo.src}.${logo.ext}`}
                            alt={name}
                            width={logo.w}
                            height={88}
                            unoptimized
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <div className="hform" id="enquire">
              <div>
                <h2>Find Your Ideal Workspace</h2>
                <p className="sub">Share your requirements. Our team will get in touch.</p>
              </div>
              <CityLeadForm
                variant="hero"
                idPrefix="h"
                areas={data.heroAreas}
                teamSizes={data.teamSizes}
                areaLabel="Area"
                submitLabel="Request Callback"
              />
              <p className="alt">
                Or call <a href={PHONE_HREF}>{PHONE_LABEL}</a>
              </p>
            </div>
          </div>
        </section>

        <SubNav />

        <section className="sec" id="markets" aria-labelledby="h-markets">
          <div className="wrap">
            <div className="stage">
              <div>
                <div className="sec-h">
                  <p className="kicker">{markets.kicker}</p>
                  <h2 id="h-markets">{markets.h2}</h2>
                  <p>{markets.intro}</p>
                </div>
                <ul className="cards" id="cards">
                  {data.cards.map((c, i) => (
                    <li
                      key={c.id}
                      className={i === 0 ? "card on" : "card"}
                      id={c.id}
                      data-k={c.key}
                      data-n={i + 1}
                    >
                      <div className="c-img">
                        <Image
                          src={c.img}
                          alt={c.imgAlt}
                          fill
                          sizes="(max-width: 680px) 100vw, (max-width: 1280px) 40vw, 360px"
                          priority={i === 0}
                        />
                      </div>
                      <div className="c-b">
                        <div>
                          <h3>
                            <Link href={c.href}>{c.name}</Link>
                          </h3>
                          <p className="meta">{c.meta}</p>
                        </div>
                        <div className="price">
                          <small>{c.priceLabel}</small>
                          <p>
                            <b>{c.priceValue}</b>
                            {c.priceUnit && <span>{c.priceUnit}</span>}
                          </p>
                        </div>
                        <ul className="pts">
                          {c.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                        <div className="c-a">
                          <Link className="btn btn-p" href={c.href} aria-label={`See ${c.name}`}>
                            See Details
                          </Link>
                          <button className="btn" type="button" data-open data-area={c.connectArea}>
                            Connect with Us
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="fine">{markets.fine}</p>
              </div>
              <CityMap data={data} />
            </div>
          </div>
        </section>

        <section className="sec soft" id="solutions" aria-labelledby="h-solutions">
          <div className="wrap">
            <div className="sec-h">
              <p className="kicker">{solutions.kicker}</p>
              <h2 id="h-solutions">{solutions.h2}</h2>
              <p>{solutions.intro}</p>
            </div>
            <div className="solwrap">
              <ul className="sols" id="sols">
                {solutions.items.map((s) => (
                  <li className="sol" key={s.title}>
                    <Link className="sol-img" href={s.href} tabIndex={-1} aria-hidden="true">
                      <Image src={s.img} alt="" fill sizes="(max-width: 700px) 82vw, 360px" />
                    </Link>
                    <div className="sol-b">
                      <h3>
                        <Link href={s.href}>{s.title}</Link>
                      </h3>
                      <p>{s.desc}</p>
                      <div className="sol-a">
                        <Link className="more" href={s.href}>
                          {s.more}
                        </Link>
                        <button className="btn" type="button" data-open data-offer={s.offer}>
                          {s.button}
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
                <li className="sol sol-o">
                  <div className="sol-b">
                    <span className="sol-t">{solutions.other.tag}</span>
                    <h3>{solutions.other.title}</h3>
                    <p>{solutions.other.desc}</p>
                    <div className="sol-a">
                      <button className="btn" type="button" data-open data-offer={solutions.other.offer}>
                        {solutions.other.button}
                      </button>
                    </div>
                  </div>
                </li>
              </ul>
              <SolsNav />
            </div>
          </div>
        </section>

        <section className="tour" id="tour" aria-labelledby="h-tour">
          <div className="wrap">
            <div>
              <p className="kicker">{tour.kicker}</p>
              <h2 id="h-tour">{tour.h2}</h2>
              <p>{tour.intro}</p>
              <ul className="contact">
                {tour.contacts.map((c) => (
                  <li key={c.label}>
                    <span>{c.label}</span>
                    {c.href ? <a href={c.href}>{c.value}</a> : <b>{c.value}</b>}
                  </li>
                ))}
              </ul>
            </div>
            <div className="tform">
              <h3>{tour.formTitle}</h3>
              <p className="sub" style={{ margin: "-8px 0 12px", color: "var(--muted)" }}>
                {tour.formSub}
              </p>
              <CityLeadForm
                variant="tour"
                idPrefix="t"
                areas={data.tourAreas}
                teamSizes={data.teamSizes}
                timelines={data.timelines}
                areaLabel="Preferred area"
                submitLabel={tour.submit}
              />
            </div>
          </div>
        </section>

        <section className="sec" id="reviews" aria-labelledby="h-rev">
          <div className="wrap">
            <div className="sec-h">
              <p className="kicker">{reviews.kicker}</p>
              <h2 id="h-rev">{reviews.h2}</h2>
            </div>
            <div className="rate">
              <b>{reviews.rating}</b>
              <span>{reviews.ratingNote}</span>
            </div>
            <ul className="quotes">
              {reviews.quotes.map((q, i) => (
                <li key={i}>
                  <figure className="quote" style={{ margin: 0 }}>
                    <span className="stars" aria-label="5 stars">
                      ★★★★★
                    </span>
                    <blockquote>{q.text}</blockquote>
                    <figcaption>
                      <b>{q.name}</b>
                      {q.role}
                      <span>{q.detail}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec" id="faq" aria-labelledby="h-faq">
          <div className="wrap">
            <div className="sec-h">
              <p className="kicker">{faq.kicker}</p>
              <h2 id="h-faq">{faq.h2}</h2>
            </div>
            <div className="faq">
              {faq.items.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <EnquiryDrawer
          areas={data.drawerAreas}
          teamSizes={data.teamSizes}
          timelines={data.timelines}
          phoneHref={PHONE_HREF}
          phoneLabel={PHONE_LABEL}
        />
        <div className="dock">
          <button className="btn btn-p" type="button" data-open>
            Get Availability
          </button>
          <a className="btn" href={PHONE_HREF}>
            Call
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
