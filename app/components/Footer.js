import { siteConfig } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-signoff rv">
          <div className="footer-signoff-copy">
            <span className="footer-label">Ready when you are</span>
            <p>Let’s make your wedding film unforgettable.</p>
          </div>
          <a className="footer-cta" href="#enquire">
            Enquire <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-main rv" style={{ "--d": "120ms" }}>
          <div className="footer-brand">
            <a className="logo" href="#top"><i />{siteConfig.name}</a>
            <p>Thoughtful wedding film editing, from first cut to final frame.</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <span className="footer-label">Explore</span>
            <a href="#films">Selected films</a>
            <a href="#services">Editing services</a>
            <a href="#process">How it works</a>
          </nav>
          <div className="footer-contact">
            <span className="footer-label">Get in touch</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
          </div>
        </div>
        <div className="footer-bottom rv" style={{ "--d": "220ms" }}>
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <span className="footer-credit">Independent film editor · UK &amp; US</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
