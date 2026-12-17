import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a href="#" className="brand">
          EQSVSALL<span className="brand-dot">.</span>
        </a>
        <div className="header-actions">
          <button type="button" className="menu-btn" aria-label="Buka menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
