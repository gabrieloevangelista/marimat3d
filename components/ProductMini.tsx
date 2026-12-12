import Link from "next/link";
import { brl, fromPrice, type Product } from "@/lib/products";
import GhostImage from "./GhostImage";

/* Card compacto das prateleiras: foto, nome e preço a partir de. */
export default function ProductMini({ p }: { p: Product }) {
  return (
    <Link className="mini" href={`/produto/${p.id}`}>
      <GhostImage className="mini-img" src={p.img} alt={p.name} sizes="200px" />
      <span className="tag">{p.tag}</span>
      <b>{p.name}</b>
      <span className="mini-price">
        a partir de <strong>{brl.format(fromPrice(p))}</strong>
      </span>
    </Link>
  );
}
