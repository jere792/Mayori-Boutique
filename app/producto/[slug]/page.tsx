import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  productSlug,
  products,
} from "@/app/data/products";
import styles from "./producto.module.scss";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const WHATSAPP_NUMBER = "51981309801";

export function generateStaticParams() {
  return products.map((product) => ({ slug: productSlug(product) }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Producto no encontrado | Mayori Boutique" };
  }

  return {
    title: `${product.nombre} | Mayori Boutique`,
    description: product.descripcion,
  };
}

export default async function ProductoPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const similar = products
    .filter((p) => p.categoria === product.categoria && p.id !== product.id)
    .slice(0, 4);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola, quiero información sobre ${product.nombre} (S/ ${product.precio.toFixed(
      2,
    )}): ${product.descripcion}`,
  )}`;

  return (
    <div className="container">
      <nav aria-label="Ruta de navegación" className={styles.breadcrumb}>
        <Link href="/" className={styles.breadcrumbLink}>
          Inicio
        </Link>
        <span className={styles.breadcrumbSep} aria-hidden="true">
          ›
        </span>
        <Link href="/#productos" className={styles.breadcrumbLink}>
          Productos
        </Link>
        <span className={styles.breadcrumbSep} aria-hidden="true">
          ›
        </span>
        <span className={styles.breadcrumbCurrent}>{product.nombre}</span>
      </nav>

      <div className={styles.grid}>
        <div className={styles.gallery}>
          <div className={styles.mainImageWrap}>
            <Image
              className={styles.mainImage}
              src={product.imagen}
              alt={product.nombre}
              width={600}
              height={600}
              priority
            />
            <span className={styles.badge}>{product.categoria}</span>
          </div>
        </div>

        <div className={styles.info}>
          <h1 className={styles.name}>{product.nombre}</h1>
          <p className={styles.price}>S/ {product.precio.toFixed(2)}</p>

          <p className={styles.description}>{product.descripcion}</p>

          <div className={styles.actions}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaWhatsapp}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Consultar por WhatsApp
            </a>
            <Link href="/#productos" className={styles.ctaSecondary}>
              Ver más productos
            </Link>
          </div>

          <div className={styles.valueProps}>
            <div className={styles.valueProp}>
              <span className={styles.valueIcon} aria-hidden="true">
                ✦
              </span>
              <div>
                <p className={styles.valueTitle}>Precio único</p>
                <p className={styles.valueText}>Todo a S/ 25 en la feria.</p>
              </div>
            </div>
            <div className={styles.valueProp}>
              <span className={styles.valueIcon} aria-hidden="true">
                ♥
              </span>
              <div>
                <p className={styles.valueTitle}>Atención cercana</p>
                <p className={styles.valueText}>
                  Te ayudamos a elegir el diseño que va contigo.
                </p>
              </div>
            </div>
            <div className={styles.valueProp}>
              <span className={styles.valueIcon} aria-hidden="true">
                ✿
              </span>
              <div>
                <p className={styles.valueTitle}>Feria · Stand 34</p>
                <p className={styles.valueText}>
                  Parque Próceres de la Independencia, Jesús María.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className={styles.similarSection}>
          <h2 className={styles.similarTitle}>
            También te puede gustar
          </h2>
          <div className={styles.similarGrid}>
            {similar.map((item) => (
              <Link
                key={item.id}
                href={`/producto/${productSlug(item)}`}
                className={styles.similarCard}
              >
                <div className={styles.similarImageWrap}>
                  <Image
                    className={styles.similarImage}
                    src={item.imagen}
                    alt={item.nombre}
                    width={400}
                    height={400}
                  />
                </div>
                <p className={styles.similarName}>{item.nombre}</p>
                <p className={styles.similarPrice}>
                  S/ {item.precio.toFixed(2)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}