"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { initCityMap } from "./cityMapEngine";
import type { CityPageData } from "./types";

export default function CityMap({ data }: { data: CityPageData }) {
  const router = useRouter();
  const ref = useRef<HTMLElement>(null);
  const navigate = useRef(router.push);
  navigate.current = router.push;

  useEffect(() => {
    const scope = ref.current?.closest<HTMLElement>("#markets");
    if (!scope) return;
    return initCityMap(scope, data, { navigate: (href) => navigate.current(href) });
  }, [data]);

  const { markets } = data;
  return (
    <aside className="mapcol" aria-label={markets.mapLabel} ref={ref}>
      <div className="map" id="map">
        <div className="canvas" id="canvas">
          <div id="map-hint">Use ctrl + scroll to zoom the map</div>
          <svg
            id="msvg"
            viewBox="0 0 400 540"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={markets.svgLabel}
            dangerouslySetInnerHTML={{ __html: data.svgInner }}
          />
          <div className="layer" id="layer" />
          <div className="map-tl">
            <span className="map-note">{markets.mapNote}</span>
            <button className="map-all" type="button" id="map-all">
              {markets.mapAll}
            </button>
            {markets.metro && (
              <button className="map-all map-metro" type="button" id="map-metro" aria-pressed="true">
                <i />
                Metro
              </button>
            )}
          </div>
          <div className="map-ctl">
            <button type="button" id="m-full" aria-label="Expand map">
              ⤢
            </button>
            <div className="zoom">
              <button type="button" id="m-in" aria-label="Zoom in">
                +
              </button>
              <button type="button" id="m-out" aria-label="Zoom out">
                −
              </button>
            </div>
          </div>
          <div className="mp" id="mp" hidden role="dialog" aria-label="Centres at this location" />
        </div>
        <div className="map-cap" id="mcap">
          <span>{markets.mapCap}</span>
        </div>
      </div>
    </aside>
  );
}
