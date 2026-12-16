"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ridges } from "../data/ridges";
import { SearchIcon } from "./icons";
import { RidgeCard } from "./ridge-card";

const ranges = ["Toate", "Făgăraș", "Piatra Craiului", "Bucegi", "Retezat", "Rodnei"] as const;
const grades = ["Toate", "A", "B", "Negradat"] as const;

export function RidgeCatalog() {
  return (
    <Suspense fallback={<div className="catalog-loading">Loading routes...</div>}>
      <CatalogContent />
    </Suspense>
  );
}

function CatalogContent() {
  const searchParams = useSearchParams();
  const rangeParam = searchParams.get("range");
  const gradeParam = searchParams.get("grade");
  const initialRange = ranges.includes(rangeParam as (typeof ranges)[number])
    ? (rangeParam as (typeof ranges)[number])
    : "Toate";
  const initialGrade = grades.includes(gradeParam as (typeof grades)[number])
    ? (gradeParam as (typeof grades)[number])
    : "Toate";

  const [activeRange, setActiveRange] = useState<(typeof ranges)[number]>(initialRange);
  const [activeGrade, setActiveGrade] = useState<(typeof grades)[number]>(initialGrade);
  const [query, setQuery] = useState("");

  const filteredRidges = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ridges.filter((ridge) => {
      const matchesRange = activeRange === "Toate" || ridge.range === activeRange;
      const matchesGrade = activeGrade === "Toate" || ridge.grade === activeGrade;
      const matchesQuery =
        !normalizedQuery ||
        ridge.name.toLowerCase().includes(normalizedQuery) ||
        ridge.range.toLowerCase().includes(normalizedQuery);
      return matchesRange && matchesGrade && matchesQuery;
    });
  }, [activeRange, activeGrade, query]);

  const rangeCounts = (range: (typeof ranges)[number]) =>
    range === "Toate" ? ridges.length : ridges.filter((ridge) => ridge.range === range).length;

  const resetFilters = () => {
    setQuery("");
    setActiveRange("Toate");
    setActiveGrade("Toate");
  };

  return (
    <section className="catalog" id="muchii">
      <header className="catalog-header">
        <div>
          <p className="section-kicker">The complete collection</p>
          <h2>Ridges, crests and traverses</h2>
        </div>
        <label className="search">
          <SearchIcon />
          <span className="sr-only">Search a ridge</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a route"
          />
        </label>
      </header>

      <div className="filters" aria-label="Filter by mountain range">
        {ranges.map((range) => (
          <button
            key={range}
            className={activeRange === range ? "filter active" : "filter"}
            onClick={() => setActiveRange(range)}
            type="button"
          >
            {range === "Toate" ? "All" : range}
            <span>{rangeCounts(range)}</span>
          </button>
        ))}
      </div>

      <div className="grade-filters" aria-label="Filter by grade">
        {grades.map((grade) => (
          <button
            key={grade}
            className={activeGrade === grade ? "filter active" : "filter"}
            onClick={() => setActiveGrade(grade)}
            type="button"
          >
            {grade === "Toate" ? "All grades" : grade === "Negradat" ? "Ungraded" : `Grade ${grade}`}
          </button>
        ))}
      </div>

      <div className="results-meta">
        <span>{filteredRidges.length} {filteredRidges.length === 1 ? "route" : "routes"}</span>
        <span className="line" />
      </div>

      <div className="ridge-grid">
        {filteredRidges.map((ridge, index) => (
          <RidgeCard key={ridge.name} ridge={ridge} index={index} />
        ))}
      </div>

      {filteredRidges.length === 0 && (
        <div className="empty-state">
          <p>No routes match this search.</p>
          <button type="button" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
