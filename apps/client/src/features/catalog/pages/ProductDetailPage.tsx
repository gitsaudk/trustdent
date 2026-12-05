import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { isAxiosError } from "axios";
import type { IApiResponse, IProduct, ProductCategory } from "@dentalbro/shared";
import { apiClient } from "../../../api/axiosClient";
import { useCart } from "../../cart/context/CartContext";

const fallbackImages: Record<ProductCategory, string> = {
  instruments: "/images/fallback-instrument.svg",
  typodonts: "/images/fallback-typodont.svg",
  books: "/images/fallback-book.svg",
  deals: "/images/fallback-deal.svg"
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
        setImage(response.data.data.imageUrl || fallbackImages[response.data.data.category]);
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

  if (loading) return <main className="product-detail-page"><p role="status">Loading product…</p></main>;
  if (error || !product) {
    return <main className="product-detail-page"><p role="alert" className="api-error">{error || "Product not found."}</p><Link to="/">Back to supplies</Link></main>;
  }

  const fallback = fallbackImages[product.category];
  return (
    <main className="product-detail-page">
      <Link className="product-detail-back" to="/">← Back to supplies</Link>
      <article className="product-detail-card">
        <div className="product-detail-image">
          <img src={image || fallback} alt={product.name} onError={() => setImage(fallback)} />
        </div>
        <div className="product-detail-info">
          <p className="eyebrow">{product.year} · {product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          {product.subCategory && <p className="product-subcategory">{product.subCategory}</p>}
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <button className="hero-button" disabled={!product.inStock} onClick={() => addToCart(product)}>
            {product.inStock ? "Add to cart" : "Out of stock"}
          </button>
        </div>
      </article>
    </main>
  );
}
