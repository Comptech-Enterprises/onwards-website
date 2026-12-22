"use client";

export default function SolsNav() {
  const scrollBy = (dir: number) => {
    const row = document.getElementById("sols");
    if (row) row.scrollBy({ left: dir * Math.max(260, row.clientWidth * 0.8) });
  };
  return (
    <div className="sol-nav">
      <button type="button" aria-label="Previous solutions" onClick={() => scrollBy(-1)}>
        ←
      </button>
      <button type="button" aria-label="Next solutions" onClick={() => scrollBy(1)}>
        →
      </button>
    </div>
  );
}
