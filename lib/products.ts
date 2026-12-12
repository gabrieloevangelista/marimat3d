import { CONFIG } from "./config";

export type Product = {
  id: string;
  tag: string;
  name: string;
  img: string;
  /** Imagens complementares exibidas na galeria do mesmo anúncio */
  imgs?: string[];
  qty: number;
  desc: string;
  /** [quantidade mínima, preço unitário em reais] */
  tiers: [number, number][];
  /** Segmentos (ids de lib/segments.ts) em que o modelo aparece */
  segs: string[];
};

/* Dados provisórios. Para ligar a uma API, troque o corpo de fetchProducts(). */
export const PRODUCTS: Product[] = [
  {
    id: "porta-escova",
    tag: "Odontologia e clínicas",
    name: "Porta-escova de dentes 3D",
    img: "/img/marimat-11-porta-escova-odonto.jpg",
    imgs: ["/img/marimat-13-porta-escova-lote.jpg"],
    qty: 50,
    desc: "Capa protetora para cabeça de escova com fecho articulado e a logo da clínica em relevo.",
    tiers: [[1, 12.9], [100, 10.9], [300, 9.5]],
    segs: ["dentistas", "saude"],
  },
  {
    id: "chaveiro-logo",
    tag: "Clientes e equipe",
    name: "Chaveiro com a sua logo",
    img: "/img/marimat-05-chaveiro-monograma-df.jpg",
    qty: 100,
    desc: "Logo, monograma ou nome da empresa em relevo, nas cores da marca. Embalado individualmente com cartão.",
    tiers: [[1, 6.9], [100, 5.9], [300, 4.9]],
    segs: ["dentistas", "advogados", "celulares", "estetica", "saude", "gastronomia"],
  },
  {
    id: "chaveiro-livre",
    tag: "Todos os segmentos",
    name: "Chaveiro em formato livre",
    img: "/img/marimat-02-chaveiros-coracao-labios.jpg",
    qty: 100,
    desc: "Coração, lábios, uma miniatura do seu produto. Se dá para desenhar, dá para imprimir.",
    tiers: [[1, 7.9], [100, 6.9], [300, 5.9]],
    segs: ["estetica", "gastronomia", "celulares"],
  },
  {
    id: "suporte-celular",
    tag: "Escritório e comércio",
    name: "Suporte de celular com marca",
    img: "/img/marimat-06-suporte-celular-embalado.jpg",
    imgs: ["/img/marimat-18-suporte-celular-uso.jpg", "/img/marimat-01-suporte-celular-chaveiro.jpg"],
    qty: 100,
    desc: "Apoia o celular na mesa e leva o nome da empresa. Embalado com cartão de contato.",
    tiers: [[1, 9.9], [100, 8.5], [300, 7.5]],
    segs: ["celulares", "advogados"],
  },
  {
    id: "suporte-dobravel",
    tag: "Assistências e lojas",
    name: "Peça dobrável com chaveiro",
    img: "/img/marimat-07-chaveiro-abridor-verde.jpg",
    qty: 100,
    desc: "Peça compacta com argola, com o nome da empresa em relevo. Cabe no bolso.",
    tiers: [[1, 8.9], [100, 7.9], [300, 6.9]],
    segs: ["celulares"],
  },
  {
    id: "pente-espelho",
    tag: "Salões e estética",
    name: "Pente com espelho",
    img: "/img/marimat-04-pente-espelho.jpg",
    imgs: ["/img/marimat-03-pentes-embalados.jpg"],
    qty: 50,
    desc: "Pente e espelho em chaveiro, com nome ou @ da marca. Ótimo para salões, lojas e clínicas.",
    tiers: [[1, 12.9], [100, 10.9], [300, 9.5]],
    segs: ["estetica"],
  },
  {
    id: "mini-caneca",
    tag: "Cafés e restaurantes",
    name: "Mini canecas chaveiro",
    img: "/img/marimat-10-canecas-chaveiro.jpg",
    qty: 50,
    desc: "Canecas em miniatura com o logo em relevo. Combinam com cafeterias, padarias e restaurantes.",
    tiers: [[1, 11.9], [100, 9.9], [300, 8.5]],
    segs: ["gastronomia"],
  },
  {
    id: "porta-comprimidos",
    tag: "Farmácias, clínicas e beleza",
    name: "Chaveiro porta-comprimidos",
    img: "/img/marimat-08-porta-comprimidos-chaveiro.jpg",
    imgs: ["/img/marimat-15-porta-comprimidos-bellas.jpg", "/img/marimat-16-porta-comprimidos-bellas-embalado.jpg"],
    qty: 50,
    desc: "Compartimento com tampa em chaveiro, com a marca gravada e embalagem individual com cartão.",
    tiers: [[1, 13.9], [100, 11.9], [300, 10.5]],
    segs: ["saude", "estetica"],
  },
  {
    id: "sob-medida",
    tag: "Projeto exclusivo",
    name: "Miniatura sob medida",
    img: "/img/marimat-09-catalogo-brindes-corporativos.jpg",
    imgs: ["/img/marimat-14-chaveiro-cardan.jpg", "/img/marimat-20-mini-geladeira-canetas.jpg"],
    qty: 50,
    desc: "A miniatura do seu negócio: mala, avião, eixo cardan, geladeira e mais. Mande a ideia e a Marimat modela.",
    tiers: [[1, 18.9], [100, 15.9], [300, 13.9]],
    segs: ["dentistas", "advogados", "celulares", "estetica", "saude", "gastronomia"],
  },
  {
    id: "porta-canetas-3d",
    tag: "Escritórios e eventos",
    name: "Porta-canetas temático 3D",
    img: "/img/marimat-12-porta-canetas-3d.jpg",
    qty: 30,
    desc: "Porta-canetas de mesa modelado no formato do seu negócio ou produto. Fica visível o ano inteiro.",
    tiers: [[1, 24.9], [50, 21.9], [150, 18.9]],
    segs: ["advogados", "saude"],
  },
  {
    id: "chaveiro-biblia",
    tag: "Igrejas e eventos",
    name: "Chaveiro mini Bíblia",
    img: "/img/marimat-17-chaveiro-biblia.jpg",
    qty: 50,
    desc: "Mini Bíblia personalizada com nome do evento ou igreja, embalada individualmente com cartão.",
    tiers: [[1, 11.9], [100, 9.9], [300, 8.5]],
    segs: [],
  },
  {
    id: "kit-churrasco",
    tag: "Corporativo premium",
    name: "Kit churrasco personalizado",
    img: "/img/marimat-19-kit-churrasco.jpg",
    qty: 20,
    desc: "Estojo personalizado com a logo da empresa e utensílios em aço e madeira. Ideal para clientes VIP e parceiros.",
    tiers: [[1, 69.9], [30, 59.9], [100, 52.9]],
    segs: ["advogados"],
  },
];

export const ALL_PRODUCTS: Product[] = PRODUCTS;

export const productImages = (p: Product): string[] =>
  p.imgs?.length ? [p.img, ...p.imgs] : [p.img];

export async function fetchProducts(): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, CONFIG.skeletonMs));
  return PRODUCTS;
}

export const unitPrice = (p: Product, q: number) =>
  p.tiers.filter((t) => q >= t[0]).pop()![1];
export const lineTotal = (p: Product, q: number) => unitPrice(p, q) * q;
export const clampQty = (v: number | string) =>
  Math.max(1, Math.min(99999, parseInt(String(v), 10) || 1));

export const fromPrice = (p: Product) => p.tiers[p.tiers.length - 1][1];
export const byId = (id: string) => PRODUCTS.find((p) => p.id === id);

/* Modelos parecidos: mesmos segmentos primeiro, depois o resto. */
export const related = (p: Product, n = 6) =>
  PRODUCTS.filter((x) => x.id !== p.id)
    .map((x) => ({ x, s: x.segs.filter((g) => p.segs.includes(g)).length }))
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((r) => r.x);

export const tierLabel = (p: Product, i: number) => {
  const [min] = p.tiers[i];
  const next = p.tiers[i + 1];
  return next ? `${min} a ${next[0] - 1} un.` : `${min} un. ou mais`;
};

export const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
