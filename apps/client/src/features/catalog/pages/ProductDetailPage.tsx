import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { isAxiosError } from "axios";
import { MessageCircle, Plus } from "lucide-react";
import type { IApiResponse, IProduct, ProductCategory } from "@dentalbro/shared";
import { apiClient } from "../../../api/axiosClient";
import { useCart } from "../../cart/context/CartContext";
import { describeTooth, readFdiNumber } from "../lib/fdi";
import { productFallback, productImage } from "../lib/productImage";
import { ACADEMIC_YEAR_LABELS } from "../lib/years";

const categoryCopy: Record<ProductCategory, { label: string; path: string }> = {
  instruments: { label: "Instruments", path: "/instruments" },
  typodonts: { label: "PCC & typodonts", path: "/typodonts" },
  books: { label: "Books", path: "/books" },
  deals: { label: "Deals", path: "/products?category=deals" }
};

export function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Product not found.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    apiClient.get<IApiResponse<IProduct>>(`/products/${id}`, { signal: controller.signal })
      .then((response) => {
        setProduct(response.data.data);
        setImage(productImage(response.data.data));
        setError("");
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        const message = isAxiosError<{ message?: string }>(requestError)
          ? requestError.response?.data?.message
          : requestError instanceof Error ? requestError.message : undefined;
        setError(message || "Could not load this product.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <main className="product-detail"><p role="status" className="detail-status">Loading product</p></main>;
  }

  if (error || !product) {
    return (
      <main className="product-detail">
        <p role="alert" className="api-error">{error || "Product not found."}</p>
        <Link className="button button-secondary" to="/products">Back to supplies</Link>
      </main>
    );
  }

  const fallback = productFallback(product);
  const tooth = describeTooth(readFdiNumber(`${product.name} ${product.subCategory ?? ""}`) ?? 0);
  const category = categoryCopy[product.category];
  const title = tooth ? tooth.position : product.name;
  const meta = tooth
    ? `FDI ${tooth.number} · ${tooth.quadrant}`
    : product.category === "books"
      ? `${product.subCategory ?? "Books"} · ${ACADEMIC_YEAR_LABELS[product.year]}`
      : product.subCategory || category.label;

  return (
    <main className="product-detail">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Supplies</Link>
        <span aria-hidden="true">/</span>
        <Link to={category.path}>{category.label}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{tooth ? `FDI ${tooth.number}` : product.name}</span>
      </nav>

      <article className="product-detail-card">
        <div className="product-detail-media">
          {tooth ? <span className="tooth-number large">{tooth.number}</span> : (
            <img src={image || fallback} alt={product.name} onError={() => setImage(fallback)} />
          )}
        </div>

        <div className="product-detail-info">
          <p className="kicker">{meta}</p>
          <h1>{title}</h1>
          <p className="detail-description">{product.description}</p>

          <div className="detail-buy">
            <span className="price-large">₹{product.price.toLocaleString("en-IN")}</span>
            <button
              className="button button-primary"
              disabled={!product.inStock}
              onClick={() => addToCart(product)}
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
              {product.inStock ? "Add to cart" : "Out of stock"}
            </button>
          </div>

          <dl className="detail-facts">
            <div>
              <dt>Stock</dt>
              <dd>{product.inStock ? "In stock" : "Out of stock"}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{category.label}</dd>
            </div>
            {tooth && (
              <div>
                <dt>FDI number</dt>
                <dd>{tooth.number}</dd>
              </div>
            )}
          </dl>

          <p className="detail-note">
            Send your college delivery address with the order. Confirm the item and total on WhatsApp or by email.
          </p>
          <a className="button-quiet" href="https://wa.me/917887861796" target="_blank" rel="noreferrer">
            <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
            Ask about this item
          </a>
        </div>
      </article>
    </main>
  );
}
