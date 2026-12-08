import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import type { IProduct } from "@dentalbro/shared";
import { describeTooth, readFdiNumber } from "../lib/fdi";
import { productFallback, productImage } from "../lib/productImage";
import { ACADEMIC_YEAR_LABELS } from "../lib/years";

export function ProductCard({ product, onAddToCart }: { product: IProduct; onAddToCart: (product: IProduct) => void }) {
  const fallback = productFallback(product);
  const [image, setImage] = useState(() => productImage(product));
  const [failed, setFailed] = useState(false);
  const productLink = product._id ? `/products/${product._id}` : undefined;
  const tooth = describeTooth(readFdiNumber(`${product.name} ${product.subCategory ?? ""}`) ?? 0);
  const title = tooth ? tooth.position : product.name;
  const meta = tooth
    ? `PCC · ${tooth.quadrant}`
    : product.category === "books"
      ? `${product.subCategory ?? "Books"} · ${ACADEMIC_YEAR_LABELS[product.year]}`
      : product.subCategory || product.category;
  const price = `₹${product.price.toLocaleString("en-IN")}`;

  const media = tooth ? (
    <span className="tooth-number">{tooth.number}</span>
  ) : !failed ? (
    <img
      src={image}
      alt=""
      loading="lazy"
      onError={() => {
        if (image !== fallback) setImage(fallback);
        else setFailed(true);
      }}
    />
  ) : (
    <span className="image-fallback">{product.category}</span>
  );

  return (
    <article className="product-card">
      {productLink ? (
        <Link className="product-media" to={productLink} aria-label={tooth ? `View FDI ${tooth.number}, ${tooth.position.toLowerCase()}` : `View ${product.name}`}>
          {media}
        </Link>
      ) : (
        <div className="product-media">{media}</div>
      )}
      <div className="product-info">
        <p className="product-meta">{meta}</p>
        <h3>{title}</h3>
        <div className="product-buy-row">
          <span className="price">{price}</span>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${title} to cart`}
          >
            <Plus size={15} strokeWidth={1.75} aria-hidden="true" />
            {product.inStock ? "Add" : "Out of stock"}
          </button>
        </div>
      </div>
    </article>
  );
}
