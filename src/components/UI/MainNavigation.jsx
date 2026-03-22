import { NavLink } from "react-router-dom";
import styles from "./Mainnavigation.module.css";

const MainNavigation = ({ open, onClose }) => {
  const linkClass = ({ isActive }) =>
    isActive ? `${styles["nav--link"]} ${styles.active}` : styles["nav--link"];

  return (
    <nav className={`${styles.nav}${open ? ` ${styles["nav--open"]}` : ""}`}>
      <ul className={styles["nav--list"]}>
        <li>
          <NavLink to="/" className={linkClass} end onClick={onClose}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={linkClass} onClick={onClose}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={linkClass} onClick={onClose}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default MainNavigation;
