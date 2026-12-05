import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" to="/"><span>🦷</span> TRUSTDENT SUPPLIES</Link>
        <p>Transparent pricing. No commission. Made for dental students.</p>
        <div><a href="https://wa.me/917887861796" target="_blank" rel="noreferrer">WhatsApp 7887861796</a><a href="mailto:hasnainbagwan111@gmail.com">Email us</a></div>
        <small>© {new Date().getFullYear()} Trustdent Supplies</small>
      </div>
    </footer>
  );
}
