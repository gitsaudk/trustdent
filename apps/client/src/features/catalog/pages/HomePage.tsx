import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Layers, MessageCircle, Tag } from "lucide-react";
import { ACADEMIC_YEARS, PRODUCT_CATEGORIES, type AcademicYear, type ProductCategory } from "@dentalbro/shared";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "../components/ProductCard";
import { ProductSkeleton } from "../components/ProductSkeleton";
import { QuickCategoryGrid } from "../components/QuickCategoryGrid";
import { ActiveFilterBar } from "../components/ActiveFilterBar";
import { FdiNumberingGuide } from "../components/FdiNumberingGuide";
import { TypodontArch } from "../components/TypodontArch";
import { ToothSetBuilder } from "../components/ToothSetBuilder";
import { useCart } from "../../cart/context/CartContext";

type CatalogMode = "home" | "catalog" | "instruments" | "typodonts";

const SUPPORT_LINK = "https://wa.me/917887861796";

const sectionCopy: Record<CatalogMode, { kicker: string; title: string }> = {
  home: { kicker: "Everything for practicals", title: "Shop the essentials" },
  catalog: { kicker: "The full catalogue", title: "All dental supplies" },
  instruments: { kicker: "Handpieces, burs and materials", title: "Instruments & handpieces" },
  typodonts: { kicker: "PCC · pre-clinical essentials", title: "Typodont teeth" }
};

export function HomePage({ mode = "home" }: { mode?: CatalogMode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const defaultCategory = mode === "instruments" ? "instruments" : mode === "typodonts" ? "typodonts" : undefined;
  const catalogOnly = mode !== "home";
  const explicitCategory = (searchParams.get("category") as ProductCategory | null) || undefined;
  const query = {
    year: searchParams.get("year") as AcademicYear | undefined,
    category: explicitCategory || defaultCategory,
    subCategory: searchParams.get("subCategory") || undefined,
    search: searchParams.get("search") || undefined
  };
  const { products, loading, error } = useProducts(query);
  const { addToCart } = useCart();
  // Books have their own year-wise page, so they stay out of the supplies grid.
  const supplies = products.filter((product) => product.category !== "books" && product.category !== "deals");
  const jawSet = supplies.find((product) => product.name === "Homo Sapien Original Jaw Set");
  const showHighlights = !query.year && !query.category && !query.subCategory && !query.search;
  const hasYearSpecificProducts = supplies.some((product) => product.year !== "all");
  const copy = sectionCopy[mode];

  function setFilter(key: string, value: string) {
    if (key === "category" && !value && defaultCategory) {
      navigate("/products");
      return;
    }
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  }

  function clearFilters() {
    if (defaultCategory) navigate("/products");
    else setSearchParams({});
  }

  return (
    <main>
      {!catalogOnly && (
        <>
          <section className="hero">
            <div className="hero-copy">
              <p className="kicker">For dental students in India</p>
              <h1>Dental supplies, priced in the open.</h1>
              <p className="hero-sub">
                Handpieces, burs, materials and individual PCC teeth for your practicals. Every price is listed
                before you message us, and no commission is added.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#catalog">
                  Shop the catalog
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a className="button-quiet" href={SUPPORT_LINK} target="_blank" rel="noreferrer">
                  <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                  WhatsApp 7887861796
                </a>
              </div>
            </div>
            <figure className="hero-visual">
              <TypodontArch className="arch" />
              <figcaption>Upper arch · FDI 11–28 · ₹55 per tooth</figcaption>
            </figure>
          </section>

          <QuickCategoryGrid />
        </>
      )}

      {!catalogOnly && (
        <section className="benefit-strip" aria-label="Store benefits">
          <div>
            <Tag size={18} strokeWidth={1.5} aria-hidden="true" />
            <p><strong>Listed prices</strong><small>No commission added at checkout</small></p>
          </div>
          <div>
            <Layers size={18} strokeWidth={1.5} aria-hidden="true" />
            <p><strong>PCC &amp; typodonts</strong><small>Single teeth or the full jaw set</small></p>
          </div>
          <div>
            <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
            <p><strong>Order by message</strong><small>WhatsApp or email, no account</small></p>
          </div>
        </section>
      )}

      <section className="catalog-section" id="catalog">
        <div className="section-intro">
          <div>
            <p className="kicker">{copy.kicker}</p>
            <h2>{copy.title}</h2>
          </div>
          <p className="result-count" aria-live="polite">
            {loading ? "Loading" : `${supplies.length} ${supplies.length === 1 ? "item" : "items"}`}
          </p>
        </div>

        {!catalogOnly && showHighlights && (
          <section className="pcc-feature" aria-labelledby="pcc-title">
            <div className="pcc-feature-copy">
              <p className="kicker">PCC jaw set</p>
              <h3 id="pcc-title">Homo Sapien Original Jaw Set</h3>
              <p>Your PCC must-have, ready for your next practical.</p>
            </div>
            <div className="pcc-price-panel">
              <span className="price-large">{jawSet ? `₹${jawSet.price.toLocaleString("en-IN")}` : "—"}</span>
              <span className="pcc-price-note">One-time price</span>
              <button
                className="button button-primary"
                disabled={!jawSet}
                onClick={() => jawSet && addToCart(jawSet)}
              >
                {jawSet ? "Add jaw set to cart" : loading ? "Loading jaw set" : "Jaw set unavailable"}
              </button>
            </div>
          </section>
        )}

        {((!catalogOnly && showHighlights) || mode === "typodonts") && <FdiNumberingGuide />}

        {mode === "typodonts" && <ToothSetBuilder />}

        <div className="catalog-toolbar">
          <div className="segmented" role="group" aria-label="Filter by product category">
            <button className={!query.category ? "active" : ""} aria-pressed={!query.category} onClick={clearFilters}>
              All supplies
            </button>
            {PRODUCT_CATEGORIES.filter((category) => category !== "books" && category !== "deals").map((category) => (
              <button
                key={category}
                className={query.category === category ? "active" : ""}
                aria-pressed={query.category === category}
                onClick={() => setFilter("category", category)}
              >
                {category === "typodonts" ? "PCC & typodonts" : "Instruments"}
              </button>
            ))}
          </div>
          {hasYearSpecificProducts && (
            <div className="segmented" role="group" aria-label="Filter by academic year">
              <button className={!query.year ? "active" : ""} aria-pressed={!query.year} onClick={() => setFilter("year", "")}>
                All years
              </button>
              {ACADEMIC_YEARS.filter((year) => year !== "all").map((year) => (
                <button key={year} className={query.year === year ? "active" : ""} aria-pressed={query.year === year} onClick={() => setFilter("year", year)}>
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>

        <ActiveFilterBar
          filters={{ ...query, category: explicitCategory }}
          onRemove={(key) => setFilter(key, "")}
          onReset={clearFilters}
        />

        {loading && <div className="product-grid">{Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}</div>}
        {error && <p role="alert" className="api-error">{error}</p>}
        {!loading && !error && !products.length && (
          <div className="empty-state">
            <p>No products match these filters.</p>
            <button className="button button-secondary" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
        {!loading && !error && !!products.length && (
          <div id="tooth-products" className="product-grid">
            {products.map((product) => <ProductCard key={product._id} product={product} onAddToCart={addToCart} />)}
          </div>
        )}

        <p className="catalog-contact">
          Can’t find what you need?{" "}
          <a href={SUPPORT_LINK} target="_blank" rel="noreferrer">Ask us on WhatsApp</a>
        </p>
      </section>
    </main>
  );
}
