"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products, productSlug } from "@/app/data/products";
import type { Product } from "@/app/data/products";
import styles from "./productGrid.module.scss";

const MOBILE_PER_PAGE = 4;

export default function ProductGrid() {
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const [page, setPage] = useState(0);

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