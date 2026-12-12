"use client";

import Image from "next/image";
import { FILTERS } from "@/lib/segments";
import { waLink } from "@/lib/config";
import { useShop } from "./Shop";
import { InstagramIcon } from "./Icons";

export default function Footer() {
  const { setSeg, goTo } = useShop();
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <Image src="/img/logo.png" alt="Marimat Personalizados 3D" width={96} height={70} />
          <p>Brindes corporativos impressos em 3D, com o logo da sua empresa. Embu das Artes e região, SP.</p>
          <a className="ig" href="https://www.instagram.com/marimat3d/" target="_blank" rel="noopener" aria-label="Instagram da Marimat">
            <InstagramIcon />
          </a>
        </div>
        <div>
          <h3>Segmentos</h3>
          <ul>
            {FILTERS.filter((f) => f.id !== "todos").map((f) => (
              <li key={f.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSeg(f.id);
                    goTo("#segmentos");
                  }}
                >
                  {f.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Atendimento</h3>
          <p>Orçamento, arte, prazo e entrega combinados pelo WhatsApp.</p>
          <a className="btn btn-line btn-sm" href={waLink("Olá, Marimat! Vim pelo site e quero tirar uma dúvida sobre brindes.")} target="_blank" rel="noopener">
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
