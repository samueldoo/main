import { FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <div>
          <span className="eyebrow">Have a good idea?</span>
          <h2>Let&apos;s make it clear, useful, and yours.</h2>
        </div>
        <div className="footer-meta">
          <a className="button button-primary" href="#hire-me">
            Start a conversation <FiArrowUpRight aria-hidden="true" />
          </a>
          <div>
            <div>Lagos, Nigeria</div>
            <div>© {new Date().getFullYear()} SamuelDoo</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
