import { Outlet } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <a
        className="whatsapp-fab"
        href="https://wa.me/917887861796"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Trustdent Supplies on WhatsApp"
      >
        <MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
