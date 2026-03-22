import { NavLink } from "react-router-dom";
import styles from "./Mainnavigation.module.css";

const MainNavigation = () => {
  return (
    <nav>
      <ul className={styles["nav--list"]}>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? `${styles["nav--link"]} ${styles.active}`
                : styles["nav--link"]
            }
            end
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? `${styles["nav--link"]} ${styles.active}`
                : styles["nav--link"]
            }
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? `${styles["nav--link"]} ${styles.active}`
                : styles["nav--link"]
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default MainNavigation;
