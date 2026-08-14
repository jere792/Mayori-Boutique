"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products, productSlug } from "@/app/data/products";
import type { Product } from "@/app/data/products";
import styles from "./productGrid.module.scss";

const MOBILE_PER_PAGE = 4;
const WHATSAPP_NUMBER = "51981309801";

export default function ProductGrid() {
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const [page, setPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const mobilePages = Math.ceil(products.length / MOBILE_PER_PAGE);
  const mobileItems = products.slice(
    page * MOBILE_PER_PAGE,
    page * MOBILE_PER_PAGE + MOBILE_PER_PAGE,
  );

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) {
      setPage((current) => {
        const next = current + direction;
        return Math.min(Math.max(next, 0), mobilePages - 1);
      });
      return;
    }
    const itemsPerView = 4;
    const card = track.querySelector("a");
    const step = (card?.getBoundingClientRect().width ?? 0) + 24;
    track.scrollBy({
      left: direction * step * itemsPerView,
      behavior: "smooth",
    });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta < -50) {
      scrollTrack(1);
    } else if (delta > 50) {
      scrollTrack(-1);
    }
  };

  return (
    <section className={styles.section} id="productos">
      <div className={styles.header}>
        <h2 className={styles.title}>Productos</h2>
        <p className={styles.subtitle}>
          Polos y prendas para niñas, adolescentes y jóvenes, con un toque
          lleno de ternura.
        </p>
      </div>

      <div className={styles.carousel}>
        <button
          type="button"
          className={styles.arrow}
          aria-label="Productos anteriores"
          onClick={() => scrollTrack(-1)}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
        </button>

        <div
          className={styles.track}
          ref={trackRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {mobileItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {(!isMobile || page === mobilePages - 1) && (
            <NewCollectionCard />
          )}
        </div>

        <button
          type="button"
          className={styles.arrow}
          aria-label="Más productos"
          onClick={() => scrollTrack(1)}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className={styles.progress}>
        {Array.from({ length: mobilePages }).map((_, index) => (
          <button
            key={index}
            type="button"
            className={`${styles.segment} ${index === page ? styles.segmentActive : ""} ${index < page ? styles.segmentDone : ""}`}
            aria-label={`Página ${index + 1}`}
            onClick={() => setPage(index)}
          />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/producto/${productSlug(product)}`}
      className={styles.card}
      aria-label={`Ver ${product.nombre}`}
    >
      <div className={styles.imageWrap}>
        <Image
          className={styles.image}
          src={product.imagen}
          alt={product.nombre}
          width={600}
          height={600}
        />
        <span className={styles.badge}>{product.categoria}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{product.nombre}</h3>
        <p className={styles.description}>{product.descripcion}</p>
        <div className={styles.footer}>
          <span className={styles.price}>S/ {product.precio.toFixed(2)}</span>
          <span className={styles.button}>Consultar</span>
        </div>
      </div>
    </Link>
  );
}

function NewCollectionCard() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hola, quiero saber más sobre sus nuevas colecciones.",
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.newCard}
    >
      <div className={styles.newCardContent}>
        <h3 className={styles.newCardTitle}>Descubre nuestras nuevas colecciones</h3>
        <p className={styles.newCardText}>
          Consulta por nuestros nuevos productos
        </p>
      </div>
      <span className={styles.newCardButton}>
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className={styles.newCardButtonText}>
          Consultar por WhatsApp
        </span>
        <span className={styles.newCardButtonShort}>WhatsApp</span>
      </span>
    </a>
  );
}