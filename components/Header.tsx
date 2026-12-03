"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "./Cart";
import { CartIcon } from "./Icons";

export default function Header() {
  const { count, open } = useCart();
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`top ${stuck ? "stuck" : ""}`}>
      <div className="wrap">
        <a className="brand" href="#inicio" aria-label="Marimat Personalizados 3D">
          <Image src="/img/logo-mark.png" alt="" width={46} height={32} priority />
          <span>
            Marimat<small>Personalizados 3D</small>
          </span>
        </a>
        <nav className="nav" aria-label="Seções">
          <a href="#segmentos">Por segmento</a>
          <a href="#produtos">Produtos</a>
          <a href="#fim-de-ano">Fim de ano</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#depoimentos">Depoimentos</a>
        </nav>
        <button className="btn btn-primary btn-sm cart-btn" type="button" onClick={open} aria-label={`Meu pedido, ${count} ${count === 1 ? "modelo" : "modelos"}`}>
          <span className="cart-ico">
            <CartIcon />
            {count > 0 && (
              <span key={count} className="badge">
                {count}
              </span>
            )}
          </span>
          Meu pedido
        </button>
      </div>
    </header>
  );
}
