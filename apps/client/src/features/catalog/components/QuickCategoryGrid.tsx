import { Link } from "react-router-dom";
import { BookOpen, Boxes, Grid2x2, Layers, RotateCcw, Wind, type LucideIcon } from "lucide-react";

const shortcuts: { label: string; detail: string; icon: LucideIcon; to: string }[] = [
  { label: "Materials & instruments", detail: "Everyday practical essentials", icon: Boxes, to: "/instruments" },
  { label: "Contra handpieces", detail: "Compare brands & warranty", icon: RotateCcw, to: "/instruments?search=contra" },
  { label: "Aerotor handpieces", detail: "High-speed handpieces", icon: Wind, to: "/instruments?search=aerotor" },
  { label: "PCC jaw set", detail: "Homo Sapien Original · ₹2,500", icon: Layers, to: "/typodonts?search=jaw" },
  { label: "FDI Typhos", detail: "Individual teeth · ₹55 each", icon: Grid2x2, to: "/typodonts?search=Typhos" },
  { label: "BDS textbooks", detail: "Year-wise references", icon: BookOpen, to: "/books" }
];

export function QuickCategoryGrid() {
  return (
    <section className="quick-category-section" aria-label="Shop by category">
      <div className="quick-category-grid">
        {shortcuts.map(({ label, detail, icon: Icon, to }) => (
          <Link className="quick-category-card" key={label} to={to}>
            <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
            <span className="quick-category-label">{label}</span>
            <span className="quick-category-detail">{detail}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
