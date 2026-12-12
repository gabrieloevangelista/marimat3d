"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { waLink } from "@/lib/config";
import { useCart } from "./Cart";
import { useShop } from "./Shop";
import { CartIcon, GridIcon, HomeIcon, SearchIcon, WhatsIcon } from "./Icons";

/* Navegação de app no celular. */
export default function TabBar() {
  const { count, open } = useCart();
  const { goTo } = useShop();
  const pathname = usePathname();

  const search = () => {
    window.scrollTo({ top: 0 });
    window.dispatchEvent(new Event("marimat:search"));
  };

  return (
    <>
    <button className={`fab ${count ? "has" : ""}`} type="button" onClick={open} aria-label={`Meu pedido, ${count} ${count === 1 ? "modelo" : "modelos"}`}>
      <CartIcon size={24} />
      {count > 0 && (
        <span key={count} className="badge">
          {count}
        </span>
      )}
    </button>
    <nav className="tabbar" aria-label="Navegação">
      <Link href="/" className={pathname === "/" ? "on" : ""}>
        <HomeIcon />
        <span>Início</span>
      </Link>
      <button type="button" onClick={() => goTo("#segmentos")}>
        <GridIcon />
        <span>Segmentos</span>
      </button>
      <button type="button" onClick={search}>
        <SearchIcon size={22} />
        <span>Buscar</span>
      </button>
      <a href={waLink("Olá, Marimat! Vim pelo site e quero tirar uma dúvida sobre brindes.")} target="_blank" rel="noopener">
        <WhatsIcon />
        <span>WhatsApp</span>
      </a>
    </nav>
    </>
  );
}
