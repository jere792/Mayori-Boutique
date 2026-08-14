export interface Product {
  id: string;
  nombre: string;
  precio: number;
  categoria: string;
  descripcion: string;
  imagen: string;
}

export const products: Product[] = [
  {
    id: "1",
    nombre: "Polo Totoro",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo Totoro.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655172/totoro_p0digo.jpg",
  },
  {
    id: "2",
    nombre: "Polo Sailor Moon",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo Sailor Moon.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655170/saylor-moon_ajsg0h.jpg",
  },
  {
    id: "3",
    nombre: "Polo Sakura Card Captor",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo Sakura Card Captor.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655167/sakura-card-captor_bbdloe.jpg",
  },
  {
    id: "4",
    nombre: "Polos Crop",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polos crop.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655163/polos-crop_fzb12i.jpg",
  },
  {
    id: "5",
    nombre: "Polo Gatos Kawai 1",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo gatos kawai 1.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655157/gatos-kawai_vewjwp.jpg",
  },
  {
    id: "6",
    nombre: "Polo Gatos Kawai 2",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo gatos kawai 2.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655155/gatos-kawai-1_invacl.jpg",
  },
  {
    id: "7",
    nombre: "Polo Conejos Kawai",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo conejitos kawai.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655150/conejitos-kawai_vrumfb.jpg",
  },
  {
    id: "8",
    nombre: "Polo Capibara",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo capibara.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786651974/capibara_ybtfns.jpg",
  },
  {
    id: "9",
    nombre: "Polo BTS",
    precio: 25,
    categoria: "Polos",
    descripcion: "Polo BTS.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786651948/bts_sedynl.jpg",
  },
  {
    id: "10",
    nombre: "Falda BTS",
    precio: 25,
    categoria: "Faldas",
    descripcion: "Falda BTS.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786651947/bts-falda_eharmd.jpg",
  },
  {
    id: "11",
    nombre: "Falda Demon Slayer",
    precio: 25,
    categoria: "Faldas",
    descripcion: "Falda Demon Slayer.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655151/demon-slayer_q9q12o.jpg",
  },
  {
    id: "12",
    nombre: "Falda Gato Luna",
    precio: 25,
    categoria: "Faldas",
    descripcion: "Falda Gato Luna.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655154/gato-luna_lqqzai.jpg",
  },
  {
    id: "13",
    nombre: "Falda Kurumi",
    precio: 25,
    categoria: "Faldas",
    descripcion: "Falda Kurumi.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655158/kurumi_zstrcg.jpg",
  },
  {
    id: "14",
    nombre: "Falda Akatsuki",
    precio: 25,
    categoria: "Faldas",
    descripcion: "Falda Akatsuki.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655158/kurumi_zstrcg.jpg",
  },
  {
    id: "15",
    nombre: "Falda Psyco Family",
    precio: 25,
    categoria: "Faldas",
    descripcion: "Falda Psyco Family.",
    imagen:
      "https://res.cloudinary.com/dpnxbnqxu/image/upload/v1786655165/psyco-family_h52s7r.jpg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function productSlug(product: Product): string {
  return product.nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => productSlug(product) === slug);
}