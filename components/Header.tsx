"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FILTERS } from "@/lib/segments";
import { useCart } from "./Cart";
import { useShop } from "./Shop";
import { CartIcon, SearchIcon, WhatsIcon } from "./Icons";
import { waLink } from "@/lib/config";

export default function Header() {
  const { count, open } = useCart();
  const { seg, setSeg, q, setQ, goTo } = useShop();
  const [stuck, setStuck] = useState(false);
  const [text, setText] = useState(q);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => setText(q), [q]);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const focus = () => input.current?.focus();
    window.addEventListener("marimat:search", focus);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("marimat:search", focus);
    };
  }, []);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    setQ(text.trim());
    input.current?.blur();
    goTo("#produtos");
  };

  const pick = (id: string) => {
    setSeg(id);
    goTo("#segmentos");
  };

  return (
    <header className={`top ${stuck ? "stuck" : ""}`}>
      <div className="wrap top-row">
        <Link className="brand" href="/" aria-label="Marimat Personalizados 3D, início">
          <Image src="/img/logo-mark.png" alt="" width={46} height={32} priority />
          <span>
            Marimat<small>Personalizados 3D</small>
          </span>
        </Link>

        <form className="search" role="search" onSubmit={search}>
          <input
            ref={input}
            type="search"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (!e.target.value) setQ("");
            }}
            placeholder="Buscar chaveiro, porta-escova, suporte..."
            aria-label="Buscar brindes"
            enterKeyHint="search"
            autoComplete="off"
          />
          <button type="submit" aria-label="Buscar">
            <SearchIcon />
          </button>
        </form>

        <a className="wa-top" href={waLink("Olá, Marimat! Vim pelo site e quero tirar uma dúvida sobre brindes.")} target="_blank" rel="noopener">
          <WhatsIcon />
          <span>
            <small>Atendimento</small>WhatsApp
          </span>
        </a>

        <button className="btn btn-primary btn-sm cart-btn" type="button" onClick={open} aria-label={`Meu pedido, ${count} ${count === 1 ? "modelo" : "modelos"}`}>
          <span className="cart-ico">
            <CartIcon />
            {count > 0 && (
              <span key={count} className="badge">
                {count}
              </span>
            )}
          </span>
          <span className="cart-txt">Meu pedido</span>
        </button>
      </div>

      <nav className="catbar" aria-label="Segmentos">
        <div className="wrap catbar-row">
          <div className="cats">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className={seg === f.id ? "on" : ""} aria-pressed={seg === f.id} onClick={() => pick(f.id)}>
                {f.id === "todos" ? "Todos" : f.label}
              </button>
            ))}
            <Link href="/produto/sob-medida">Sob medida</Link>
          </div>
          <div className="cat-links">
            <Link href="/#fim-de-ano">Fim de ano</Link>
            <Link href="/#como-funciona">Como funciona</Link>
            <Link href="/#depoimentos">Depoimentos</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
