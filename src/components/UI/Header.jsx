import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

import MainNavigation from "./MainNavigation";
import { LogoMH } from "./Logo";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`${styles.header} container`}>
      <div className={styles["logo--container"]}>
        <LogoMH variant="icon" className="w-full h-full" />
      </div>
      <MainNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className={styles["header--right"]}>
        <Link className={styles["button--primary"]}>Book a Call</Link>
        <button
          className={styles["nav--toggle"]}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
};

export default Header;
