import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ACADEMIC_YEARS, type AcademicYear } from "@dentalbro/shared";
import { useCart } from "../../cart/context/CartContext";
import { ProductCard } from "../components/ProductCard";
import { ProductSkeleton } from "../components/ProductSkeleton";
import { useProducts } from "../hooks/useProducts";
import { ACADEMIC_YEAR_LABELS } from "../lib/years";

const YEAR_ORDER: AcademicYear[] = ACADEMIC_YEARS.filter((year) => year !== "all");

function parseYear(value: string | null): AcademicYear | undefined {
  return YEAR_ORDER.find((year) => year === value);
}

export function BooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const year = parseYear(searchParams.get("year"));
  const { products, loading, error } = useProducts({ category: "books", year });
  const { addToCart } = useCart();

  const sorted = useMemo(() => [...products].sort((a, b) => {
    const yearDelta = YEAR_ORDER.indexOf(a.year) - YEAR_ORDER.indexOf(b.year);
    return yearDelta !== 0 ? yearDelta : a.name.localeCompare(b.name);
  }), [products]);

  function selectYear(next: AcademicYear | undefined) {
    const params = new URLSearchParams(searchParams);
    if (next) params.set("year", next);
    else params.delete("year");
    setSearchParams(params);
  }

  return (
    <main>
      <section className="catalog-section">
        <header className="books-header">
          <p className="kicker">Bookstore</p>
          <h1>Year-wise BDS textbooks</h1>
          <p className="books-sub">
            Standard references and exam guides for every BDS year. Prices are listed up front, and books ship with
            your supplies in the same order.
          </p>
        </header>

        <div className="catalog-toolbar">
          <div className="segmented" role="group" aria-label="Filter books by academic year">
            <button className={!year ? "active" : ""} aria-pressed={!year} onClick={() => selectYear(undefined)}>
              All years
            </button>
            {YEAR_ORDER.map((option) => (
              <button
                key={option}
                className={year === option ? "active" : ""}
                aria-pressed={year === option}
                onClick={() => selectYear(option)}
              >
                {ACADEMIC_YEAR_LABELS[option]}
              </button>
            ))}
          </div>
          <p className="result-count" aria-live="polite">
            {loading ? "Loading" : `${sorted.length} ${sorted.length === 1 ? "book" : "books"}`}
          </p>
        </div>

        {loading && (
          <div className="product-grid">{Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}</div>
        )}
        {error && <p role="alert" className="api-error">{error}</p>}
        {!loading && !error && !sorted.length && (
          <div className="empty-state">
            <p>No books listed for this year yet.</p>
            <button className="button button-secondary" onClick={() => selectYear(undefined)}>Show all books</button>
          </div>
        )}
        {!loading && !error && !!sorted.length && (
          <div className="product-grid">
            {sorted.map((product) => <ProductCard key={product._id} product={product} onAddToCart={addToCart} />)}
          </div>
        )}
      </section>
    </main>
  );
}
