import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { IProduct } from "@dentalbro/shared";
import { useCart } from "../../cart/context/CartContext";
import { useProducts } from "../hooks/useProducts";
import { readFdiNumber } from "../lib/fdi";

interface Quadrant {
  key: number;
  label: string;
  numbers: number[];
}

const QUADRANTS: Quadrant[] = [
  { key: 1, label: "Upper right", numbers: [18, 17, 16, 15, 14, 13, 12, 11] },
  { key: 2, label: "Upper left", numbers: [21, 22, 23, 24, 25, 26, 27, 28] },
  { key: 3, label: "Lower left", numbers: [31, 32, 33, 34, 35, 36, 37, 38] },
  { key: 4, label: "Lower right", numbers: [48, 47, 46, 45, 44, 43, 42, 41] }
];

const MAX_PER_TOOTH = 99;
const typodontQuery = { category: "typodonts" as const };

function toothNumberOf(product: IProduct): number | null {
  return readFdiNumber(`${product.name} ${product.subCategory ?? ""}`);
}

/** Quantity picker for every FDI tooth, added to the cart as one order. */
export function ToothSetBuilder() {
  const { products, loading, error } = useProducts(typodontQuery);
  const { addToCart } = useCart();
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [status, setStatus] = useState("");

  const productsByTooth = useMemo(() => {
    const map = new Map<number, IProduct>();
    products.forEach((product) => {
      const number = toothNumberOf(product);
      if (number !== null) map.set(number, product);
    });
    return map;
  }, [products]);

  const unitPrice = productsByTooth.get(11)?.price ?? 0;
  const selectedTeeth = Object.values(quantities).filter((quantity) => quantity > 0);
  const selectedCount = selectedTeeth.reduce((total, quantity) => total + quantity, 0);
  const selectedTotal = selectedCount * unitPrice;
  const priceLabel = unitPrice ? `₹${unitPrice.toLocaleString("en-IN")} each` : "";

  function setQuantity(number: number, quantity: number) {
    setStatus("");
    setQuantities((current) => {
      const next = { ...current };
      const clamped = Math.max(0, Math.min(MAX_PER_TOOTH, quantity));
      if (clamped === 0) delete next[number];
      else next[number] = clamped;
      return next;
    });
  }

  function addSelection() {
    if (!selectedCount) return;
    Object.entries(quantities).forEach(([number, quantity]) => {
      const product = productsByTooth.get(Number(number));
      if (product && quantity > 0) addToCart(product, quantity);
    });
    setStatus(`Added ${selectedCount} ${selectedCount === 1 ? "tooth" : "teeth"} to your cart.`);
    setQuantities({});
  }

  function renderTooth(number: number) {
    const product = productsByTooth.get(number);
    const quantity = quantities[number] ?? 0;

    return (
      <div key={number} className={`tooth-tile${quantity ? " selected" : ""}`}>
        <span className="tooth-tile-number">{number}</span>
        <div className="tooth-stepper">
          <button
            type="button"
            aria-label={`Remove one FDI ${number}`}
            disabled={!product || quantity === 0}
            onClick={() => setQuantity(number, quantity - 1)}
          >
            <Minus size={12} strokeWidth={2} aria-hidden="true" />
          </button>
          <output aria-label={`FDI ${number} quantity`}>{quantity}</output>
          <button
            type="button"
            aria-label={`Add one FDI ${number}`}
            disabled={!product || quantity >= MAX_PER_TOOTH}
            onClick={() => setQuantity(number, quantity + 1)}
          >
            <Plus size={12} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  if (error) return null;

  return (
    <section className="tooth-builder" aria-labelledby="tooth-builder-title">
      <div className="tooth-builder-head">
        <div>
          <p className="kicker">PCC · build your set</p>
          <h2 id="tooth-builder-title">Pick every tooth you need</h2>
          <p>Set a quantity for each FDI number, then add the whole set to your cart at once.</p>
        </div>
        {priceLabel && <p className="tooth-builder-price">{priceLabel}</p>}
      </div>

      {loading ? (
        <p className="tooth-builder-status" aria-live="polite">Loading the tooth set…</p>
      ) : (
        <div className="tooth-quadrants">
          {QUADRANTS.map((quadrant) => (
            <div key={quadrant.key} className="tooth-quadrant">
              <h3>{quadrant.label}</h3>
              <div className="tooth-quadrant-grid">{quadrant.numbers.map(renderTooth)}</div>
            </div>
          ))}
        </div>
      )}

      <div className="tooth-builder-foot">
        <div className="tooth-builder-summary">
          <p>
            <strong>{selectedCount}</strong> {selectedCount === 1 ? "tooth" : "teeth"} selected
          </p>
          <span className="price">₹{selectedTotal.toLocaleString("en-IN")}</span>
        </div>
        <div className="tooth-builder-actions">
          <button
            type="button"
            className="button button-secondary"
            disabled={!selectedCount}
            onClick={() => setQuantities({})}
          >
            Clear
          </button>
          <button type="button" className="button button-primary" disabled={!selectedCount} onClick={addSelection}>
            Add {selectedCount || "set"} to cart
          </button>
        </div>
      </div>

      <p className="tooth-builder-status" aria-live="polite">{status}</p>
    </section>
  );
}
