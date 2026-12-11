import "./Footer.css";
import Link from "next/link";
import { home } from "@/data/home";

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-row">
          <div className="footer-col">
            <div className="footer-col-header">
              <p className="bodyCopy">Navigate</p>
            </div>
            <div className="footer-col-links">
              {home.nav.menu.map((item) =>
                item.href.startsWith("mailto:") ? (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ),
              )}
            </div>
          </div>
          <div className="footer-col">
            <div className="footer-col-header">
              <p className="bodyCopy">Support</p>
            </div>
            <div className="footer-col-links">
              <a href={home.footer.legalHref}>{home.footer.legalLabel}</a>
              <a href={home.footer.manageHref}>{home.footer.manageLabel}</a>
            </div>
          </div>
          <div className="footer-col">
            <div className="footer-col-header">
              <p className="bodyCopy">Contact</p>
            </div>
            <div className="footer-col-links">
              <a href={home.footer.contactHref}>{home.footer.contactLabel}</a>
            </div>
          </div>
        </div>
        <div className="footer-row">
          <div className="footer-copyright">
            <h5>{home.footer.mark}</h5>
            <p className="bodyCopy">Boxing · Strength · Community</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
