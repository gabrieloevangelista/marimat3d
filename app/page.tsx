import Image from "next/image";
import BannerSlider from "@/components/BannerSlider";
import GhostImage from "@/components/GhostImage";
import OpenCartButton from "@/components/OpenCartButton";
import Perks from "@/components/Perks";
import Products from "@/components/Products";
import Reveal from "@/components/Reveal";
import Segments from "@/components/Segments";
import Shelf from "@/components/Shelf";
import { byId } from "@/lib/products";

const BEST = ["chaveiro-logo", "porta-escova", "suporte-celular", "pente-espelho", "porta-comprimidos", "mini-caneca", "porta-canetas-3d", "kit-churrasco"]
  .map((id) => byId(id)!)
  .filter(Boolean);

export default function Page() {
  return (
    <>
      <main id="inicio">
        <BannerSlider />

        <div className="wrap">
          <Perks />
        </div>

        <section className="best">
          <div className="wrap">
            <Shelf title="Mais pedidos para o fim de ano" items={BEST} />
          </div>
        </section>

        <section className="segments" id="segmentos">
          <div className="wrap">
            <Reveal as="header" className="head">
              <p className="eyebrow">Brindes especiais por segmento</p>
              <h2>O brinde certo para o segmento do seu negócio</h2>
              <p className="sub">
                De clínicas odontológicas a escritórios de advocacia e lojas de celulares: criamos peças úteis que fazem sentido na rotina do seu cliente.
              </p>
            </Reveal>
            <Segments />
          </div>
        </section>

        <section id="produtos">
          <div className="wrap">
            <Reveal as="header" className="head">
              <p className="eyebrow">Loja de brindes</p>
              <h2>Escolha o modelo e a quantidade</h2>
              <p className="sub">Monte o pedido e receba o orçamento com a arte para aprovar. Quanto maior a quantidade, menor o valor por peça.</p>
            </Reveal>
            <Products />
          </div>
        </section>

        <section className="year" id="fim-de-ano">
          <div className="wrap">
            <div>
              <Reveal>
                <p className="eyebrow">Fim de ano</p>
                <h2>Cartão de Natal some em janeiro. O brinde continua com a sua marca.</h2>
                <p className="sub">Uma lembrança útil fica na chave, na mesa ou na bolsa por meses.</p>
              </Reveal>
              <dl className="uses">
                {[
                  ["Clientes", "Agradeça a parceria do ano com algo que eles vão usar de verdade."],
                  ["Equipe", "Reconhecimento com o nome da empresa e, se quiser, o de cada pessoa."],
                  ["Parceiros e fornecedores", "Lembrança padronizada para toda a carteira, embalada e com cartão."],
                  ["Confraternização e eventos", "Peças prontas para a festa de fim de ano ou o evento de janeiro."],
                ].map(([t, d], i) => (
                  <Reveal key={t} delay={i * 80}>
                    <dt>{t}</dt>
                    <dd>{d}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>
            <Reveal delay={120}>
              <GhostImage
                className="sq"
                src="/img/marimat-03-pentes-embalados.jpg"
                alt="Pentes amarelos com espelho, embalados em saquinho com cartão"
                sizes="(max-width: 1000px) 100vw, 530px"
              />
            </Reveal>
          </div>
        </section>

        <section id="como-funciona">
          <div className="wrap steps">
            <Reveal>
              <GhostImage
                className="sq"
                src="/img/marimat-01-suporte-celular-chaveiro.jpg"
                alt="Suporte de celular e porta-batom azuis com chaveiro dourado"
                sizes="(max-width: 1000px) 100vw, 530px"
              />
            </Reveal>
            <div>
              <Reveal>
                <p className="eyebrow">Como funciona</p>
                <h2>Do pedido à entrega, em quatro passos</h2>
              </Reveal>
              <ol>
                {[
                  ["Monte o pedido", "Escolha os modelos e a quantidade aproximada."],
                  ["Envie o logo","Arquivo, foto ou só o nome da empresa. A Marimat prepara a arte."],
                  ["Aprove o orçamento e a arte", "Você vê como a peça vai ficar antes de qualquer impressão."],
                  ["Produção e entrega", "Aprovou, a Marimat imprime, embala e combina a entrega."],
                ].map(([t, d], i) => (
                  <Reveal as="li" key={t} delay={i * 90}>
                    <div>
                      <b>{t}</b>
                      <span>{d}</span>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="reviews" id="depoimentos">
          <div className="wrap">
            <Reveal as="header" className="head">
              <p className="eyebrow">Depoimentos</p>
              <h2>Quem recebeu, aprovou</h2>
              <p className="sub">Mensagens reais de clientes que encomendaram seus brindes e lembrancinhas com a Marimat.</p>
            </Reveal>
            <div className="reviews-grid">
              {[
                {
                  src: "/img/depoimento-01-thauane.jpg",
                  alt: "Mensagem de Thauane Santos no WhatsApp elogiando as caixinhas personalizadas da Bellas Santos",
                  author: "Thauane Santos",
                  detail: "Bellas Santos · Caixinhas personalizadas com cartão",
                  width: 736,
                  height: 452,
                },
                {
                  src: "/img/depoimento-02-lembrancinhas.jpg",
                  alt: "Mensagem de cliente no WhatsApp agradecendo pelo carinho e elogiando as lembrancinhas personalizadas",
                  author: "Cliente Marimat",
                  detail: "Lembrancinhas personalizadas",
                  width: 736,
                  height: 224,
                },
              ].map((item, i) => (
                <Reveal as="figure" className="review-card" key={item.src} delay={i * 90}>
                  <div className="review-shot">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 820px) 100vw, 520px"
                    />
                  </div>
                  <figcaption>
                    <b>{item.author}</b>
                    <span>{item.detail}</span>
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="close">
          <div className="wrap">
            <Reveal>
              <h2>Não sabe qual modelo escolher?</h2>
              <p className="sub">Diga quantas pessoas vão receber e o segmento da empresa. A Marimat sugere o brinde.</p>
              <div className="cta">
                <OpenCartButton>Montar meu pedido</OpenCartButton>
                <a className="btn btn-text" href="https://www.instagram.com/marimat3d/" target="_blank" rel="noopener">
                  Ver mais no Instagram
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

    </>
  );
}
