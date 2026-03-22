import { Link } from "react-router-dom";
import styles from "./Header.module.css";

import MainNavigation from "./MainNavigation";
import { LogoMH } from "./Logo";

// import logoStyles from "./Logo.module.css";

const Header = () => {
  return (
    <header className={`${styles.header} container`}>
      <div className={styles["logo--container"]}>
        <LogoMH variant="icon" className="w-full h-full" />
      </div>
      <MainNavigation />
      <Link className={styles["button--primary"]}>Book a Call</Link>
    </header>
  );
};

export default Header;
