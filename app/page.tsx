import Image from "next/image";
import { CartProvider } from "@/components/Cart";
import Countdown from "@/components/Countdown";
import GhostImage from "@/components/GhostImage";
import Header from "@/components/Header";
import OpenCartButton from "@/components/OpenCartButton";
import Products from "@/components/Products";
import Reveal from "@/components/Reveal";
import Segments from "@/components/Segments";
import SmoothScroll from "@/components/SmoothScroll";
import { InstagramIcon } from "@/components/Icons";

export default function Page() {
  return (
    <CartProvider>
      <SmoothScroll />
      <Header />

      <main id="inicio">
        <section className="hero">
          <div className="wrap">
            <div className="hero-text">
              <Reveal><Countdown /></Reveal>
              <Reveal as="h1" delay={80}>Um brinde com o seu logo que o cliente usa o ano inteiro</Reveal>
              <Reveal as="p" className="lead" delay={160}>
                Porta-escovas, chaveiros, suportes de celular e miniaturas 3D com o logo e as cores da sua empresa, cada um embalado individualmente. Feitos em Embu das Artes.
              </Reveal>
              <Reveal className="cta" delay={240}>
                <a className="btn btn-primary" href="#segmentos">Ver por segmento</a>
                <a className="btn btn-text" href="#produtos">Escolher modelos</a>
              </Reveal>
              <Reveal as="ul" className="inline-facts" delay={320}>
                <li>Seu logo e suas cores</li>
                <li>Embalagem individual</li>
                <li>Impressão 3D própria</li>
              </Reveal>
            </div>
            <Reveal className="hero-img-wrap" delay={120}>
              <GhostImage
                className="hero-img"
                src="/img/marimat-11-porta-escova-odonto.jpg"
                alt="Porta-escovas de dentes personalizados em impressão 3D com a logo da clínica odontológica"
                sizes="(max-width: 1000px) 100vw, 480px"
                priority
              />
            </Reveal>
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

      <footer>
        <div className="wrap">
          <Image src="/img/logo.png" alt="Marimat Personalizados 3D" width={96} height={70} />
          <p>Impressão 3D em Embu das Artes e região, SP</p>
          <a className="ig" href="https://www.instagram.com/marimat3d/" target="_blank" rel="noopener" aria-label="Instagram da Marimat">
            <InstagramIcon />
          </a>
        </div>
      </footer>
    </CartProvider>
  );
}
