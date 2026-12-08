import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ChevronDown, Menu, MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "../features/cart/context/CartContext";
import { BrandMark } from "./BrandMark";

const SUPPORT_LINK = "https://wa.me/917887861796";

export function Navbar() {
  const { count } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("search") || "";
  const [search, setSearch] = useState(query);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => setSearch(query), [query]);
  useEffect(() => {
    setMenuOpen(false);
    if (dropdownRef.current) dropdownRef.current.open = false;
  }, [location.pathname, location.search]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams(location.search);
    if (search.trim()) params.set("search", search.trim());
    else params.delete("search");
    const searchString = params.toString();
    navigate({ pathname: "/products", search: searchString ? `?${searchString}` : "" });
  }

  return (
    <header className="site-header">
      <div className="header-bar">
        <Link className="brand" to="/">
          <BrandMark />
          <span className="brand-name">Trustdent<span> Supplies</span></span>
        </Link>

        <nav className="primary-nav" aria-label="Store">
          <NavLink to="/" end>Home</NavLink>
          <details ref={dropdownRef} className={`nav-dropdown${location.pathname === "/instruments" ? " current" : ""}`}>
            <summary>Instruments <ChevronDown size={14} strokeWidth={1.5} aria-hidden="true" /></summary>
            <div className="nav-dropdown-menu">
              <Link to="/instruments">All instruments</Link>
              <Link to="/instruments?search=bur">Dental burs</Link>
              <Link to="/instruments?search=contra">Contra handpieces</Link>
              <Link to="/instruments?search=aerotor">Aerotor handpieces</Link>
            </div>
          </details>
          <NavLink to="/typodonts">PCC &amp; typodonts</NavLink>
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/products" end>All supplies</NavLink>
        </nav>

        <form className="header-search" role="search" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="store-search">Search supplies</label>
          <Search size={16} strokeWidth={1.5} aria-hidden="true" />
          <input
            id="store-search"
            type="search"
            placeholder="Search supplies or FDI"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit" className="visually-hidden">Search</button>
        </form>

        <Link className="cart-link" to="/cart">
          <ShoppingBag size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>Cart</span>
          <span className="cart-count">{count}</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.5} aria-hidden="true" />}
          <span className="visually-hidden">{menuOpen ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <form className="header-search" role="search" onSubmit={submitSearch}>
            <label className="visually-hidden" htmlFor="mobile-search">Search supplies</label>
            <Search size={16} strokeWidth={1.5} aria-hidden="true" />
            <input
              id="mobile-search"
              type="search"
              placeholder="Search supplies or FDI"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit" className="visually-hidden">Search</button>
          </form>
          <nav aria-label="Store">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/instruments">Instruments</NavLink>
            <NavLink to="/typodonts">PCC &amp; typodonts</NavLink>
            <NavLink to="/books">Books</NavLink>
            <NavLink to="/products">All supplies</NavLink>
            <a href={SUPPORT_LINK} target="_blank" rel="noreferrer">
              <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" /> WhatsApp support
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
