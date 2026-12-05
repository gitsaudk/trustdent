import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ACADEMIC_YEARS, PRODUCT_CATEGORIES, type AcademicYear, type ProductCategory } from "@dentalbro/shared";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "../components/ProductCard";
import { ProductSkeleton } from "../components/ProductSkeleton";
import { QuickCategoryGrid } from "../components/QuickCategoryGrid";
import { ActiveFilterBar } from "../components/ActiveFilterBar";
import { FdiNumberingGuide } from "../components/FdiNumberingGuide";
import { useCart } from "../../cart/context/CartContext";

type CatalogMode = "home" | "catalog" | "instruments" | "typodonts";

export function HomePage({ mode = "home" }: { mode?: CatalogMode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const defaultCategory = mode === "instruments" ? "instruments" : mode === "typodonts" ? "typodonts" : undefined;
  const catalogOnly = mode !== "home";
  const query = {
    year: searchParams.get("year") as AcademicYear | undefined,
    category: (searchParams.get("category") as ProductCategory | null) || defaultCategory,
    subCategory: searchParams.get("subCategory") || undefined,
    search: searchParams.get("search") || undefined
  };
  const { products, loading, error } = useProducts(query);
  const { addToCart } = useCart();
  const jawSet = products.find((product) => product.name === "Homo Sapien Original Jaw Set");
  const showHighlights = !query.year && !query.category && !query.subCategory && !query.search;
  const hasYearSpecificProducts = products.some((product) => product.year !== "all");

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
            <p className="eyebrow">Built for dental students</p>
            <h1>Trusted supplies.<br /><span>Transparent prices.</span></h1>
            <p className="hero-brand">🦷 TRUSTDENT SUPPLIES 🦷</p>
            <p>Transparent Pricing <span>•</span> No Commission <span>•</span> Student-Friendly Dental Supplies</p>
            <p className="hero-promise">Making instruments affordable with quality assurance.</p>
            <div className="hero-actions">
              <a className="hero-button" href="#catalog">Shop supplies <span aria-hidden="true">→</span></a>
              <a className="hero-contact" href="https://wa.me/917887861796" target="_blank" rel="noreferrer">WhatsApp: 7887861796</a>
            </div>
          </div>
          </section>

          <QuickCategoryGrid />
        </>
      )}

        {!catalogOnly && <section className="benefit-strip" aria-label="Store benefits">
          <div><span>₹</span><p><strong>Fair, clear prices</strong><small>No hidden commission</small></p></div>
          <div><span>🦷</span><p><strong>Student essentials</strong><small>Tools for your practicals</small></p></div>
          <div><span>📦</span><p><strong>College delivery</strong><small>Tell us where to deliver</small></p></div>
        </section>}

        <section className="catalog-section" id="catalog">
          <div className="section-intro">
            <div>
              <p className="eyebrow">{mode === "typodonts" ? "PCC · pre-clinical essentials" : mode === "instruments" ? "Practical-ready dental tools" : "Made for your dental journey"}</p>
              <h2>{mode === "typodonts" ? "Typodont teeth selection" : mode === "instruments" ? "Instruments & handpieces" : mode === "catalog" ? "All dental supplies" : "Shop the essentials"}</h2>
            </div>
            <Link to="/cart" className="view-cart-link">View your cart <span aria-hidden="true">↗</span></Link>
          </div>

          {!catalogOnly && showHighlights && <section className="pcc-feature" aria-labelledby="pcc-title">
            <div className="pcc-feature-copy">
              <p className="eyebrow">Pre-clinical essentials</p>
              <h2 id="pcc-title">Practice with confidence.</h2>
              <p>Your PCC must-have: the Homo Sapien Original Jaw Set, ready for your next practical.</p>
              <div className="pcc-price"><strong>₹2,500</strong><span>One-time price</span></div>
              <button
                className="hero-button"
                disabled={!jawSet}
                onClick={() => jawSet && addToCart(jawSet)}
              >
                {jawSet ? "Add jaw set to cart" : loading ? "Loading jaw set..." : "Jaw set unavailable"}
              </button>
            </div>
            <div className="pcc-illustration" aria-hidden="true">
              <span className="pcc-sparkle">✦</span><span className="pcc-tooth">😁</span>
              <span className="pcc-caption">HOMO SAPIEN<br />ORIGINAL JAW SET</span>
            </div>
          </section>}

          {((!catalogOnly && showHighlights) || mode === "typodonts") && <FdiNumberingGuide />}

          <div className="catalog-heading">
            <div><p className="eyebrow">Transparent prices, always</p><h2>{mode === "typodonts" ? "Select individual teeth" : "Browse the catalog"}</h2></div>
            <input aria-label="Search products" placeholder="Search supplies or FDI number..." value={query.search || ""} onChange={(event) => setFilter("search", event.target.value)} />
          </div>
          <ActiveFilterBar
            filters={query}
            onRemove={(key) => setFilter(key, "")}
            onReset={clearFilters}
          />
          {hasYearSpecificProducts && <div className="filter-tabs" aria-label="Filter by academic year">
            <button className={!query.year ? "active" : ""} onClick={() => setFilter("year", "")}>All years</button>
            {ACADEMIC_YEARS.filter((year) => year !== "all").map((year) => (
              <button key={year} className={query.year === year ? "active" : ""} onClick={() => setFilter("year", year)}>{year}</button>
            ))}
          </div>}
          <div className="category-tabs" aria-label="Filter by product category">
            <button className={!query.category ? "active" : ""} onClick={() => clearFilters()}>All supplies</button>
            {PRODUCT_CATEGORIES.filter((category) => category !== "books" && category !== "deals").map((category) => (
              <button key={category} className={query.category === category ? "active" : ""} onClick={() => setFilter("category", category)}>{category === "typodonts" ? "PCC & typodonts" : "Instruments"}</button>
            ))}
          </div>
          {loading && <div className="product-grid">{Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}</div>}
          {error && <p role="alert" className="api-error">{error}</p>}
          {!loading && !error && !products.length && <div className="empty-state">No products match these filters. <button onClick={clearFilters}>Clear filters</button></div>}
          {!loading && !error && !!products.length && (
            <div id="tooth-products" className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} onAddToCart={addToCart} />)}</div>
          )}
          <div className="catalog-contact">Can’t find what you need? <a href="https://wa.me/917887861796" target="_blank" rel="noreferrer">Ask us on WhatsApp ↗</a></div>
        </section>
      </main>
  );
}
