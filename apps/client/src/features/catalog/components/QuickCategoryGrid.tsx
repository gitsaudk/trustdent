import { Link } from "react-router-dom";

const shortcuts = [
  { label: "Materials & instruments", detail: "Everyday practical essentials", icon: "🛠️", to: "/instruments" },
  { label: "Contra handpieces", detail: "Compare brands & warranty", icon: "⚙️", to: "/instruments?search=contra" },
  { label: "Aerotor handpieces", detail: "High-speed handpieces", icon: "💨", to: "/instruments?search=aerotor" },
  { label: "PCC jaw set", detail: "Homo Sapien Original · ₹2,500", icon: "😁", to: "/typodonts?search=jaw" },
  { label: "FDI Typhos", detail: "Individual teeth · ₹55 each", icon: "🦷", to: "/typodonts?search=Typhos" }
];

export function QuickCategoryGrid() {
  return (
    <section className="quick-category-section" aria-label="Shop by category">
      <div className="quick-category-grid">
        {shortcuts.map((shortcut) => (
          <Link className="quick-category-card" key={shortcut.label} to={shortcut.to}>
            <span className="quick-category-icon" aria-hidden="true">{shortcut.icon}</span>
            <span className="quick-category-label">{shortcut.label}</span>
            <span className="quick-category-detail">{shortcut.detail}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
