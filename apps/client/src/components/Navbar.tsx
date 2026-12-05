import { useEffect, useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../features/cart/context/CartContext";

export function Navbar() {
  const { count } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("search") || "";
  const [search, setSearch] = useState(query);

  useEffect(() => setSearch(query), [query]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams(location.search);
    if (search.trim()) params.set("search", search.trim());
    else params.delete("search");
    const searchString = params.toString();
    navigate({ pathname: "/products", search: searchString ? `?${searchString}` : "" });
  }

  return (
    <header className="store-navigation">
      <div className="store-header">
        <Link className="brand" to="/"><span className="brand-mark">🦷</span><span>TRUSTDENT<span> SUPPLIES</span></span></Link>
        <form className="header-search" role="search" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="store-search">Search supplies</label>
          <input id="store-search" type="search" placeholder="Search supplies or FDI number..." value={search} onChange={(event) => setSearch(event.target.value)} />
          <button type="submit" aria-label="Search">⌕</button>
        </form>
        <Link className="cart-nav-link" to="/cart">
          <span aria-hidden="true">🛒</span><span>Cart</span><span className="cart-count">{count}</span>
        </Link>
      </div>
      <nav className="category-nav" aria-label="Store navigation">
        <NavLink to="/" end>⌂ <span>Home</span></NavLink>
        <details className={`nav-dropdown${location.pathname === "/instruments" ? " current" : ""}`}>
          <summary>Instruments <span aria-hidden="true">⌄</span></summary>
          <div className="nav-dropdown-menu">
            <Link to="/instruments">All instruments</Link>
            <Link to="/instruments?search=bur">Dental burs</Link>
            <Link to="/instruments?search=contra">Contra handpieces</Link>
            <Link to="/instruments?search=aerotor">Aerotor handpieces</Link>
          </div>
        </details>
        <NavLink to="/typodonts">PCC &amp; typodonts</NavLink>
        <NavLink to="/products" end>All supplies</NavLink>
        <a className="category-support" href="https://wa.me/917887861796" target="_blank" rel="noreferrer">WhatsApp support ↗</a>
      </nav>
    </header>
  );
}
