import { useState } from "react";
import { Link } from "react-router-dom";
import type { IProduct, ProductCategory } from "@dentalbro/shared";

const fallbackImages: Record<ProductCategory, string> = {
  instruments: "/images/fallback-instrument.svg",
  typodonts: "/images/fallback-typodont.svg",
  books: "/images/fallback-book.svg",
  deals: "/images/fallback-deal.svg"
};

export function ProductCard({ product, onAddToCart }: { product: IProduct; onAddToCart: (product: IProduct) => void }) {
  const fallback = fallbackImages[product.category];
  const [image, setImage] = useState(product.imageUrl || fallback);
  const [failed, setFailed] = useState(false);
  const productLink = product._id ? `/products/${product._id}` : undefined;

  return (
    <article className="product-card">
      {productLink ? (
        <Link className="product-image-frame product-image-link" to={productLink} aria-label={`View ${product.name}`}>
          {!failed ? <img src={image} alt="" loading="lazy" onError={() => {
            if (image !== fallback) setImage(fallback);
            else setFailed(true);
          }} /> : <div className="image-fallback">{product.category}</div>}
        </Link>
      ) : (
        <div className="product-image-frame">
          {!failed ? <img src={image} alt={product.name} loading="lazy" onError={() => {
            if (image !== fallback) setImage(fallback);
            else setFailed(true);
          }} /> : <div className="image-fallback">{product.category}</div>}
        </div>
      )}
      <div className="product-info">
        <p className="product-meta">{product.year} · {product.category}</p>
        <h3>{productLink ? <Link to={productLink}>{product.name}</Link> : product.name}</h3>
        <p className="product-subcategory">{product.subCategory || product.description}</p>
        <div className="product-buy-row">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <button disabled={!product.inStock} onClick={() => onAddToCart(product)}>
            {product.inStock ? "Add to cart" : "Out of stock"}
          </button>
        </div>
      </div>
    </article>
  );
}
