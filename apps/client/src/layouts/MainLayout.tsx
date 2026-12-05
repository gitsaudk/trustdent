import { Outlet } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

export function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <a className="whatsapp-fab" href="https://wa.me/917887861796" target="_blank" rel="noreferrer" aria-label="Chat with Trustdent Supplies on WhatsApp">
        <span aria-hidden="true">◉</span><span>Need help?</span>
      </a>
    </>
  );
}
