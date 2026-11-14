"use client";

import { useRef, useState } from "react";
import BrandLogo from "./BrandLogo";
import styles from "./Navbar.module.css";

const LINKS = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/outsourcing", label: "Outsourcing" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  function closeOnEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className={`${styles.header} ${open ? styles.open : ""}`} onKeyDown={closeOnEscape}>
      <nav aria-label="Navegación principal" className="editorial-wrap">
        <div className={styles.inner}>
          <BrandLogo animated tone="light" className={styles.logo} />
          <button
            ref={menuButton}
            type="button"
            className={styles.toggle}
            onClick={() => setOpen((previous) => !previous)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-controls="navegacion"
            aria-expanded={open}
          >
            <span>{open ? "Cerrar" : "Menú"}</span>
            <span aria-hidden="true" className={styles.bars} />
          </button>
          <ul id="navegacion" className={styles.links}>
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
