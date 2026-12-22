/* eslint-disable @typescript-eslint/no-explicit-any */
import type { CityPageData } from "./types";

interface Opts {
  navigate: (href: string) => void;
}

const NS = "http://www.w3.org/2000/svg";

export function initCityMap(scope: HTMLElement, data: CityPageData, opts: Opts): () => void {
  const $ = <T extends Element = HTMLElement>(s: string) => scope.querySelector(s) as T;
  const cleanups: Array<() => void> = [];
  const on = (
    el: EventTarget,
    type: string,
    fn: (e: any) => void,
    o?: AddEventListenerOptions,
  ) => {
    el.addEventListener(type, fn, o);
    cleanups.push(() => el.removeEventListener(type, fn, o));
  };

  const { KX, KY, LON0, LAT0, KM } = data.mapConsts;
  const LOC = data.LOC;
  const pj = (la: number, lo: number): [number, number] => [(lo - LON0) * KX, (LAT0 - la) * KY];

  const cards = Array.from(scope.querySelectorAll<HTMLElement>(".card"));
  const map = $("#map");
  const canvas = $("#canvas");
  const svg = $<SVGSVGElement>("#msvg");
  const layer = $("#layer");
  const mp = $("#mp");

  layer.innerHTML = "";
  svg.querySelector("#metro")?.remove();

  const chips: { k: string; x: number; y: number; el: HTMLElement; sx?: number; sy?: number }[] = [];
  const cityEls: { x: number; y: number; el: HTMLElement; t?: number }[] = [];

  Object.keys(LOC).forEach((k) => {
    const L = LOC[k];
    const xy = pj(L.ll[0], L.ll[1]);
    const el = document.createElement("button");
    el.type = "button";
    el.className = "chip" + (L.side === "l" ? " l" : L.side === "b" ? " b" : "");
    el.setAttribute("data-k", k);
    el.setAttribute(
      "aria-label",
      `${L.n}, ${L.centres.length}${L.centres.length > 1 ? " centres" : " centre"}, ${L.pl} ${L.pv}${L.pu ? " " + L.pu : ""}`,
    );
    el.innerHTML =
      `<span class="pr"><span class="fr">${L.pl}</span><span>${L.pv}${L.pu ? `<i class="pm">${L.pu}</i>` : ""}</span></span>` +
      `<span class="cnt"></span><span class="lbl">${L.n}</span>`;
    layer.appendChild(el);
    chips.push({ k, x: xy[0], y: xy[1], el });
  });
  data.AREAS.forEach((c) => {
    const xy = pj(c[1], c[2]);
    const el = document.createElement("span");
    el.className = "city area";
    el.textContent = c[0];
    layer.appendChild(el);
    cityEls.push({ x: xy[0], y: xy[1], el, t: c[3] });
  });
  data.CITIES.forEach((c) => {
    const xy = pj(c[1], c[2]);
    const el = document.createElement("span");
    el.className = "city";
    el.textContent = c[0];
    layer.appendChild(el);
    cityEls.push({ x: xy[0], y: xy[1], el });
  });

  const stnEls: { x: number; y: number; el: HTMLElement; major: boolean }[] = [];
  let metroOn = true;
  const mg = document.createElementNS(NS, "g");
  mg.setAttribute("id", "metro");
  svg.appendChild(mg);
  const seen: Record<string, { el: HTMLElement }> = {};
  Object.keys(data.METRO || {}).forEach((n) => {
    const L = data.METRO[n];
    const pl = document.createElementNS(NS, "polyline");
    pl.setAttribute(
      "points",
      L.s
        .map((q) => {
          const xy = pj(q[1], q[2]);
          return xy[0].toFixed(1) + "," + xy[1].toFixed(1);
        })
        .join(" "),
    );
    pl.setAttribute("fill", "none");
    pl.setAttribute("stroke", L.c);
    pl.setAttribute("stroke-width", "2.5");
    pl.setAttribute("stroke-linecap", "round");
    pl.setAttribute("stroke-linejoin", "round");
    pl.setAttribute("vector-effect", "non-scaling-stroke");
    pl.setAttribute("opacity", ".4");
    mg.appendChild(pl);
    L.s.forEach((q) => {
      if (seen[q[0]]) {
        seen[q[0]].el.classList.add("ix");
        return;
      }
      const xy = pj(q[1], q[2]);
      const el = document.createElement("span");
      el.className = "stn";
      el.style.borderColor = L.c;
      el.innerHTML = `<i></i><em>${q[0]}</em>`;
      layer.appendChild(el);
      seen[q[0]] = { el };
      stnEls.push({ x: xy[0], y: xy[1], el, major: !!q[3] });
    });
  });

  const xs = chips.map((c) => c.x);
  const ys = chips.map((c) => c.y);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const HOME = {
    cx: (minx + maxx) / 2,
    cy: (miny + maxy) / 2,
    w: Math.max(24 * KM, (maxx - minx) * 1.5) * 1.15,
  };
  let cam = { cx: HOME.cx, cy: HOME.cy, w: HOME.w };
  let raf = 0;
  const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  const size = (): [number, number] => [canvas.clientWidth || 400, canvas.clientHeight || 540];

  function paint() {
    const [W, H] = size();
    const vw = cam.w, vh = (vw * H) / W, vx = cam.cx - vw / 2, vy = cam.cy - vh / 2, k = W / vw;
    svg.setAttribute("viewBox", `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
    const place = (o: { x: number; y: number; el: HTMLElement }, pad: number) => {
      const x = (o.x - vx) * k, y = (o.y - vy) * k;
      o.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
      o.el.style.display = x < -pad || x > W + pad || y < -40 || y > H + 40 ? "none" : "";
    };
    chips.forEach((c) => {
      c.sx = (c.x - vx) * k;
      c.sy = (c.y - vy) * k;
    });
    const order = chips.slice().sort((a, b) => a.sy! - b.sy!);
    order.forEach((c, i) => {
      for (let j = 0; j < i; j++) {
        const o = order[j];
        if (Math.abs(c.sx! - o.sx!) < 110 && Math.abs(c.sy! - o.sy!) < 48) c.sy = o.sy! + 48;
      }
    });
    chips.forEach((c) => {
      c.el.style.transform = `translate(${c.sx!.toFixed(1)}px,${c.sy!.toFixed(1)}px) translate(-50%,calc(-100% - 8px))`;
      c.el.style.display = c.sx! < -90 || c.sx! > W + 90 || c.sy! < -40 || c.sy! > H + 40 ? "none" : "";
    });
    (mg as SVGElement).style.display = metroOn ? "" : "none";
    stnEls.forEach((c) => {
      place(c, 20);
      const lab = cam.w <= 8 * KM || (c.major && cam.w <= 22 * KM);
      c.el.classList.toggle("lb", lab);
      if (!metroOn || (cam.w > 20 * KM && !c.major) || cam.w > 90 * KM) c.el.style.display = "none";
    });
    cityEls.forEach((c) => {
      place(c, 60);
      if (c.el.classList.contains("area")) {
        let hide = cam.w > ({ 1: 34, 2: 14, 3: 7 } as Record<number, number>)[c.t || 2] * KM;
        if (!hide) {
          const ax = (c.x - vx) * k, ay = (c.y - vy) * k;
          chips.forEach((q) => {
            if (Math.abs(ax - q.sx!) < 130 && ay > q.sy! - 70 && ay < q.sy! + 24) hide = true;
          });
        }
        if (hide) c.el.style.display = "none";
      }
    });
  }

  function fly(to: { cx?: number; cy?: number; w?: number }, ms?: number) {
    const target = {
      cx: to.cx == null ? cam.cx : to.cx,
      cy: to.cy == null ? cam.cy : to.cy,
      w: Math.max(2 * KM, Math.min(150 * KM, to.w == null ? cam.w : to.w)),
    };
    cancelAnimationFrame(raf);
    if (reduce || (!ms && ms !== undefined)) {
      cam = target;
      paint();
      return;
    }
    const from = { ...cam };
    let t0: number | null = null;
    const step = (ts: number) => {
      t0 = t0 || ts;
      const p = Math.min(1, (ts - t0) / (ms || 600));
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      cam = {
        cx: from.cx + (target.cx - from.cx) * e,
        cy: from.cy + (target.cy - from.cy) * e,
        w: from.w + (target.w - from.w) * e,
      };
      paint();
      if (p < 1) raf = requestAnimationFrame(step);
    };
    step(performance.now());
  }

  function setActive(k: string) {
    cards.forEach((c) => c.classList.toggle("on", c.getAttribute("data-k") === k));
    chips.forEach((c) => c.el.classList.toggle("on", c.k === k));
  }
  const closeMp = () => {
    mp.hidden = true;
  };
  function openMp(k: string) {
    const L = LOC[k], n = L.centres.length;
    const rank = (c: string[]) => (/^coworking/i.test(c[1]) ? 0 : 1);
    mp.innerHTML =
      `<button class="mp-x" type="button" aria-label="Close">×</button>` +
      `<div class="mp-h"><img src="${L.img}" alt=""><div><b>${L.n}</b><span>${n}${n > 1 ? " centres" : " centre"} · ${L.pl} ${L.pv}${L.pu ? " " + L.pu : ""}</span></div></div>` +
      `<ul class="mp-l">${L.centres
        .slice()
        .sort((a, b) => rank(a) - rank(b))
        .map(
          (c) =>
            `<li><a href="${c[2]}"><span><b>${c[0]}</b><i>${c[1]}</i><u>${c[3]}</u></span><span class="go">→</span></a></li>`,
        )
        .join("")}</ul>` +
      `<div class="mp-f"><button class="btn btn-p" type="button" data-open data-area="${L.n}">Connect with Us</button>` +
      `<a class="btn" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/Onward+Workspaces+${L.n.replace(/ /g, "+")}">Open in Maps</a></div>`;
    mp.hidden = false;
  }
  function select(k: string) {
    setActive(k);
    openMp(k);
    const [W, H] = size();
    const w = Math.min(cam.w, 16 * KM), vh = (w * H) / W, xy = pj(LOC[k].ll[0], LOC[k].ll[1]);
    fly({ cx: xy[0], cy: xy[1] + vh * 0.22, w }, 600);
  }
  chips.forEach((c) =>
    on(c.el, "click", (e) => {
      e.stopPropagation();
      select(c.k);
    }),
  );
  const backAll = () => {
    closeMp();
    fly(HOME, 600);
  };
  on(mp, "click", (e) => {
    if (e.target.closest(".mp-x")) {
      backAll();
      return;
    }
    const a = e.target.closest("a[href^='/']") as HTMLAnchorElement | null;
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      opts.navigate(a.getAttribute("href")!);
    }
  });
  let dn: { x: number; y: number } | null = null;
  on(canvas, "pointerdown", (e) => {
    dn = { x: e.clientX, y: e.clientY };
  });
  on(canvas, "click", (e) => {
    if (mp.hidden || e.target.closest(".chip,button,.mp,a")) return;
    if (dn && Math.hypot(e.clientX - dn.x, e.clientY - dn.y) > 6) return;
    backAll();
  });
  cards.forEach((c) => {
    on(c, "click", (e) => {
      if (e.target.closest("a,button")) return;
      const a = c.querySelector<HTMLElement>("h3 a,.c-a a");
      if (a) a.click();
    });
    on(c, "mouseenter", () => setActive(c.getAttribute("data-k")!));
  });
  on($("#map-all"), "click", backAll);
  on($("#m-in"), "click", () => fly({ w: cam.w * 0.6 }, 300));
  on($("#m-out"), "click", () => fly({ w: cam.w / 0.6 }, 300));
  const mb = scope.querySelector<HTMLElement>("#map-metro");
  if (mb) {
    on(mb, "click", () => {
      metroOn = !metroOn;
      mb.setAttribute("aria-pressed", String(metroOn));
      mb.classList.toggle("off", !metroOn);
      paint();
    });
  }
  const aside = $(".mapcol");
  function setFull(onOff: boolean) {
    map.classList.toggle("full", onOff);
    aside.classList.toggle("open", onOff);
    $("#m-full").setAttribute("aria-label", onOff ? "Close expanded map" : "Expand map");
    setTimeout(() => fly(HOME, 0), 30);
  }
  on($("#m-full"), "click", () => setFull(!map.classList.contains("full")));
  on(document, "keydown", (e) => {
    if (e.key === "Escape") {
      if (!mp.hidden) backAll();
      else if (map.classList.contains("full")) setFull(false);
    }
  });

  function zoomAt(f: number, sx: number, sy: number) {
    const [W, H] = size();
    const vw = cam.w, k = W / vw, vh = (vw * H) / W;
    const wx = cam.cx - vw / 2 + sx / k, wy = cam.cy - vh / 2 + sy / k;
    const nw = Math.max(2 * KM, Math.min(150 * KM, vw / f)), nk = W / nw, nvh = (nw * H) / W;
    cam = { cx: wx - sx / nk + nw / 2, cy: wy - sy / nk + nvh / 2, w: nw };
    paint();
  }
  let hintT: ReturnType<typeof setTimeout>;
  const hint = () => {
    const h = scope.querySelector("#map-hint");
    if (!h) return;
    h.classList.add("on");
    clearTimeout(hintT);
    hintT = setTimeout(() => h.classList.remove("on"), 1300);
  };
  cleanups.push(() => clearTimeout(hintT));
  on(
    canvas,
    "wheel",
    (e) => {
      if (!(e.ctrlKey || e.metaKey || map.classList.contains("full"))) {
        hint();
        return;
      }
      e.preventDefault();
      cancelAnimationFrame(raf);
      const r = canvas.getBoundingClientRect();
      zoomAt(
        Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * (Math.abs(e.deltaY) < 40 && e.ctrlKey ? 0.012 : 0.0022)),
        e.clientX - r.left,
        e.clientY - r.top,
      );
    },
    { passive: false },
  );
  on(canvas, "dblclick", (e) => {
    if (e.target.closest(".chip,button,.mp,a")) return;
    cancelAnimationFrame(raf);
    const r = canvas.getBoundingClientRect();
    zoomAt(1.8, e.clientX - r.left, e.clientY - r.top);
  });

  let drag: { x: number; y: number } | null = null;
  let pinch: { d: number; mx: number; my: number } | null = null;
  const ptrs: Record<number, { x: number; y: number; t: string }> = {};
  const pinchState = () => {
    const a = Object.keys(ptrs).map((k) => ptrs[+k]);
    if (a.length < 2) return null;
    const dx = a[0].x - a[1].x, dy = a[0].y - a[1].y, r = canvas.getBoundingClientRect();
    return { d: Math.hypot(dx, dy) || 1, mx: (a[0].x + a[1].x) / 2 - r.left, my: (a[0].y + a[1].y) / 2 - r.top };
  };
  on(canvas, "pointerdown", (e) => {
    if (e.target.closest(".chip,button,.mp,a")) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY, t: e.pointerType };
    cancelAnimationFrame(raf);
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {}
    if (Object.keys(ptrs).length >= 2) {
      drag = null;
      pinch = pinchState();
      canvas.classList.add("drag");
    } else if (e.pointerType !== "touch" || map.classList.contains("full")) {
      drag = { x: e.clientX, y: e.clientY };
      canvas.classList.add("drag");
    }
  });
  on(canvas, "pointermove", (e) => {
    const q = ptrs[e.pointerId];
    if (q) {
      q.x = e.clientX;
      q.y = e.clientY;
    }
    if (pinch) {
      const n = pinchState();
      if (!n) return;
      const k = cam.w / size()[0];
      cam.cx -= (n.mx - pinch.mx) * k;
      cam.cy -= (n.my - pinch.my) * k;
      zoomAt(n.d / pinch.d, n.mx, n.my);
      pinch = n;
      return;
    }
    if (!drag) return;
    const k2 = cam.w / size()[0];
    cam.cx -= (e.clientX - drag.x) * k2;
    cam.cy -= (e.clientY - drag.y) * k2;
    drag = { x: e.clientX, y: e.clientY };
    paint();
  });
  const end = (e: PointerEvent) => {
    delete ptrs[e.pointerId];
    if (Object.keys(ptrs).length < 2) pinch = null;
    if (!Object.keys(ptrs).length) {
      drag = null;
      canvas.classList.remove("drag");
    }
  };
  on(canvas, "pointerup", end);
  on(canvas, "pointercancel", end);
  on(window, "resize", paint);

  // highlight the card nearest the middle of the screen while the list scrolls
  const markets = scope;
  const cardSpy = () => {
    const m = markets.getBoundingClientRect();
    if (!(m.top < window.innerHeight && m.bottom > 0)) return;
    const mid = window.innerWidth <= 980 ? (380 + window.innerHeight) / 2 : window.innerHeight * 0.45;
    let bk: string | null = null, bd = 1e9;
    cards.forEach((c) => {
      const r = c.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mid);
      if (r.bottom > 0 && r.top < window.innerHeight && d < bd) {
        bd = d;
        bk = c.getAttribute("data-k");
      }
    });
    const cur = cards.find((c) => c.classList.contains("on"));
    if (bk && (!cur || cur.getAttribute("data-k") !== bk)) setActive(bk);
  };
  let tick = false;
  on(
    window,
    "scroll",
    () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        cardSpy();
        tick = false;
      });
    },
    { passive: true },
  );

  const first = cards[0]?.getAttribute("data-k");
  if (first) setActive(first);
  paint();

  return () => {
    cancelAnimationFrame(raf);
    cleanups.forEach((fn) => fn());
    layer.innerHTML = "";
    svg.querySelector("#metro")?.remove();
    mp.hidden = true;
  };
}
