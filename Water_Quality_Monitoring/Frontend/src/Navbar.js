
import { Link, NavLink } from "react-router-dom";
const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "15px 40px",
    background: "linear-gradient(90deg, #007bff, #00d4ff)", // smooth gradient
    color: "#fff",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.15)", // deeper shadow
    position: "sticky",
    top: 0,
    zIndex: 1000,
    borderBottom: "1px solid rgba(255,255,255,0.2)",
  },
  siteTitle: {
    fontSize: "32px",
    fontWeight: "bold",
    textDecoration: "none",
    color: "#fff",
    letterSpacing: "1px",
    transition: "transform 0.3s ease, color 0.3s ease",
  },
  siteTitleHover: {
    transform: "scale(1.05)",
    color: "#ffc107",
  },
  linkList: {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  listItem: {
    marginLeft: "30px",
  },
  link: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    position: "relative",
    transition: "all 0.3s ease",
    padding: "6px 0",
  },
  linkHover: {
    color: "#d1e8ff", // subtle hover color
  },
  activeLink: {
    color: "#ffc107", // yellow highlight
    borderBottom: "3px solid #ffc107", // stronger underline
    paddingBottom: "3px",
    fontWeight: "700",
  },
};


export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.siteTitle}>
        Water Quality Monitoring
      </Link>
      <ul style={styles.linkList}>
        <li style={styles.listItem}>
          <NavLink to="/Complaint" style={styles.link} activeStyle={styles.activeLink}>
            Raise Complaint
          </NavLink>
        </li>
        <li style={styles.listItem}>
          <NavLink to="/StayAware" style={styles.link} activeStyle={styles.activeLink}>
            Stay Aware
          </NavLink>
        </li>
        <li style={styles.listItem}>
          <NavLink to="/About" style={styles.link} activeStyle={styles.activeLink}>
            About
          </NavLink>
        </li>
        <li style={styles.listItem}>
          <NavLink to="/Login" style={styles.link} activeStyle={styles.activeLink}>
            Admin
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
