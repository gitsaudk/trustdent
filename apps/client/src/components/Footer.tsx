import { Link } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" to="/">
          <BrandMark size={26} />
          <span>Trustdent Supplies</span>
        </Link>
        <p>Dental instruments, typodonts and practical essentials for students in India.</p>
        <div className="footer-links">
          <a href="https://wa.me/917887861796" target="_blank" rel="noreferrer">
            <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" /> WhatsApp 7887861796
          </a>
          <a href="mailto:hasnainbagwan111@gmail.com">
            <Mail size={15} strokeWidth={1.5} aria-hidden="true" /> hasnainbagwan111@gmail.com
          </a>
        </div>
        <small>© {new Date().getFullYear()} Trustdent Supplies · Prices in INR</small>
      </div>
    </footer>
  );
}
