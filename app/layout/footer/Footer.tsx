import Image from "next/image";
import Link from "next/link";
import styles from "./footer.module.scss";

const LOGO_URL =
  "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786646526/c6530b7d-5b86-4081-8523-580c0a69c40c_a86oe5.png";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Image
            className={styles.logo}
            src={LOGO_URL}
            alt="Mayori Boutique"
            width={140}
            height={42}
          />
          <p className={styles.tagline}>
            Productos únicos con un toque adorable para alegrar tu día.
          </p>
        </div>

        <nav className={styles.nav} aria-label="Navegación del pie">
          <h3 className={styles.heading}>Navegación</h3>
          <Link href="/" className={styles.link}>
            Inicio
          </Link>
          <a href="/#productos" className={styles.link}>
            Productos
          </a>
          <a href="/#nosotros" className={styles.link}>
            Nosotros
          </a>
        </nav>

        <div className={styles.contact}>
          <h3 className={styles.heading}>Contacto</h3>
          <p className={styles.text}>Mayori Boutique</p>
          <p className={styles.text}>Lima, Perú</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Mayori Boutique. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}