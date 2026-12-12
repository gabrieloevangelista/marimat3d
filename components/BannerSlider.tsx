"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Countdown from "./Countdown";
import GhostImage from "./GhostImage";
import { useShop } from "./Shop";

type Slide = {
  id: string;
  tone: "light" | "navy" | "sun" | "sky";
  eyebrow: React.ReactNode;
  title: string;
  text: string;
  img: string;
  alt: string;
  cta: { label: string; href?: string; seg?: string; hash?: string };
  alt2?: { label: string; hash: string };
};

const SLIDES: Slide[] = [
  {
    id: "logo",
    tone: "light",
    eyebrow: <Countdown />,
    title: "Um brinde com o seu logo que o cliente usa o ano inteiro",
    text: "Porta-escovas, chaveiros, suportes de celular e miniaturas 3D com o logo e as cores da sua empresa, cada um embalado individualmente.",
    img: "/img/marimat-11-porta-escova-odonto.jpg",
    alt: "Porta-escovas de dentes personalizados em impressão 3D com a logo da clínica odontológica",
    cta: { label: "Ver por segmento", hash: "#segmentos" },
    alt2: { label: "Escolher modelos", hash: "#produtos" },
  },
  {
    id: "natal",
    tone: "navy",
    eyebrow: <p className="kicker">Fim de ano</p>,
    title: "Cartão de Natal some em janeiro. O brinde continua com a sua marca.",
    text: "Lembranças úteis para clientes, equipe e parceiros, embaladas e com cartão.",
    img: "/img/marimat-03-pentes-embalados.jpg",
    alt: "Pentes amarelos com espelho, embalados em saquinho com cartão",
    cta: { label: "Montar pedido de fim de ano", hash: "#produtos" },
    alt2: { label: "Para quem dar", hash: "#fim-de-ano" },
  },
  {
    id: "celulares",
    tone: "sky",
    eyebrow: <p className="kicker">Lojas de celulares e assistências</p>,
    title: "Suporte de celular com a logo e o WhatsApp da loja",
    text: "Entregue junto com o aparelho novo ou no retorno do reparo. O cliente lembra de você toda vez que apoia o celular.",
    img: "/img/marimat-18-suporte-celular-uso.jpg",
    alt: "Suporte de celular personalizado em uso sobre a mesa",
    cta: { label: "Ver brindes para lojas", seg: "celulares" },
  },
  {
    id: "sob-medida",
    tone: "sun",
    eyebrow: <p className="kicker">Projeto exclusivo</p>,
    title: "A miniatura do seu negócio, impressa em 3D",
    text: "Mala, avião, eixo cardan, geladeira e mais. Mande a ideia e a Marimat modela.",
    img: "/img/marimat-14-chaveiro-cardan.jpg",
    alt: "Chaveiro em formato de eixo cardan impresso em 3D",
    cta: { label: "Ver miniatura sob medida", href: "/produto/sob-medida" },
  },
];

export default function BannerSlider() {
  const { setSeg, goTo } = useShop();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const total = SLIDES.length;

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const n = (i + total) % total;
      el.scrollTo({ left: el.clientWidth * n, behavior: "smooth" });
    },
    [total]
  );

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => setActive(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!paused.current && !document.hidden) go(active + 1);
    }, 6000);
    return () => clearInterval(t);
  }, [active, go]);

  const act = (c: Slide["cta"] | { label: string; hash: string }) => {
    if ("seg" in c && c.seg) {
      setSeg(c.seg);
      goTo("#segmentos");
    } else if ("hash" in c && c.hash) goTo(c.hash);
  };

  return (
    <section
      className="banner wrap"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onFocusCapture={() => (paused.current = true)}
    >
      <div className="slides" ref={track}>
        {SLIDES.map((s, i) => {
          const Title = i === 0 ? "h1" : "h2";
          return (
            <article key={s.id} className={`slide tone-${s.tone}`} aria-roledescription="slide" aria-label={`${i + 1} de ${total}`} aria-hidden={i !== active}>
              <div className="slide-txt">
                {s.eyebrow}
                <Title>{s.title}</Title>
                <p>{s.text}</p>
                <div className="cta">
                  {s.cta.href ? (
                    <Link className="btn btn-primary" href={s.cta.href} tabIndex={i === active ? 0 : -1}>
                      {s.cta.label}
                    </Link>
                  ) : (
                    <button className="btn btn-primary" type="button" onClick={() => act(s.cta)} tabIndex={i === active ? 0 : -1}>
                      {s.cta.label}
                    </button>
                  )}
                  {s.alt2 && (
                    <button className="btn btn-text" type="button" onClick={() => act(s.alt2!)} tabIndex={i === active ? 0 : -1}>
                      {s.alt2.label}
                    </button>
                  )}
                </div>
              </div>
              <GhostImage className="slide-img" src={s.img} alt={s.alt} sizes="(max-width: 760px) 100vw, 520px" priority={i === 0} />
            </article>
          );
        })}
      </div>
      <button className="sl-arrow prev" type="button" onClick={() => go(active - 1)} aria-label="Destaque anterior">
        &#8249;
      </button>
      <button className="sl-arrow next" type="button" onClick={() => go(active + 1)} aria-label="Próximo destaque">
        &#8250;
      </button>
      <div className="dots">
        {SLIDES.map((s, i) => (
          <button key={s.id} type="button" className={i === active ? "on" : ""} aria-label={`Ir para o destaque ${i + 1}`} aria-current={i === active} onClick={() => go(i)} />
        ))}
      </div>
    </section>
  );
}
