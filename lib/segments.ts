export type Segment = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  img: string;
  alt: string;
  ideas: string[];
  productId: string;
  productLabel: string;
  suggestedQty: number;
  note: string;
};

export const SEGMENTS: Segment[] = [
  {
    id: "dentistas",
    badge: "Odontologia",
    title: "Dentistas e clínicas odontológicas",
    subtitle: "Brindes de uso diário que acompanham o paciente no banheiro, na bolsa e em viagens.",
    img: "/img/marimat-11-porta-escova-odonto.jpg",
    alt: "Porta-escovas de dentes personalizados em impressão 3D com a logo da clínica odontológica",
    ideas: [
      "Porta-escova de dentes com fecho articulado e logo em relevo",
      "Estojo personalizado para alinhadores e aparelhos móveis",
      "Chaveiro em formato de dente com nome e telefone da clínica",
    ],
    productId: "porta-escova",
    productLabel: "Porta-escova 3D",
    suggestedQty: 50,
    note: "Segmento: Dentista / Clínica odontológica. Interesse em porta-escova de dentes personalizado com a logo da clínica.",
  },
  {
    id: "advogados",
    badge: "Jurídico",
    title: "Advogados e escritórios",
    subtitle: "Peças sóbrias com acabamento limpo para presentear clientes, parceiros e equipes.",
    img: "/img/marimat-05-chaveiro-monograma-df.jpg",
    alt: "Chaveiro personalizado com monograma em relevo para escritório",
    ideas: [
      "Chaveiro com monograma ou brasão do escritório em duas cores",
      "Suporte de celular discreto para mesa de reunião e home office",
      "Organizador de mesa e porta-cartões com a identidade do escritório",
    ],
    productId: "chaveiro-logo",
    productLabel: "Chaveiro monograma",
    suggestedQty: 50,
    note: "Segmento: Escritório de advocacia. Interesse em brindes corporativos personalizados com o monograma do escritório.",
  },
  {
    id: "celulares",
    badge: "Tecnologia",
    title: "Lojas de celulares e assistências",
    subtitle: "Acessórios úteis entregues junto com o aparelho novo ou no retorno de um reparo.",
    img: "/img/marimat-06-suporte-celular-embalado.jpg",
    alt: "Suportes de celular personalizados embalados individualmente com cartão da loja",
    ideas: [
      "Suporte de celular de mesa com a logo e o WhatsApp da loja",
      "Peça dobrável com argola de chaveiro para apoiar o aparelho",
      "Organizador de cabos e fones nas cores da sua marca",
    ],
    productId: "suporte-celular",
    productLabel: "Suporte de celular",
    suggestedQty: 100,
    note: "Segmento: Loja de celulares / Assistência técnica. Interesse em suportes de celular personalizados com a marca da loja.",
  },
  {
    id: "estetica",
    badge: "Beleza",
    title: "Salões e clínicas de estética",
    subtitle: "Lembranças compactas que vão direto para a bolsa e mantêm o @ da marca sempre visível.",
    img: "/img/marimat-04-pente-espelho.jpg",
    alt: "Pente com espelho em chaveiro personalizado com o nome do salão",
    ideas: [
      "Pente com espelho em chaveiro nas cores da sua identidade",
      "Porta-batom com argola dourada e nome ou Instagram gravado",
      "Chaveiros em formato de lábios, coração ou ícone da marca",
    ],
    productId: "pente-espelho",
    productLabel: "Pente com espelho",
    suggestedQty: 50,
    note: "Segmento: Salão de beleza / Clínica de estética. Interesse em pentes com espelho ou porta-batom personalizados.",
  },
  {
    id: "saude",
    badge: "Saúde",
    title: "Farmácias, médicos e clínicas",
    subtitle: "Utilidade real na rotina de cuidados do paciente, reforçando confiança e lembrança.",
    img: "/img/marimat-08-porta-comprimidos-chaveiro.jpg",
    alt: "Chaveiro porta-comprimidos com a logo da clínica gravada na tampa",
    ideas: [
      "Chaveiro porta-comprimidos com tampa e marca em relevo",
      "Suporte de mesa personalizado para recepção e consultórios",
      "Embalagem individual com cartão de contato e horários",
    ],
    productId: "porta-comprimidos",
    productLabel: "Porta-comprimidos",
    suggestedQty: 50,
    note: "Segmento: Farmácia / Clínica médica. Interesse em chaveiros porta-comprimidos personalizados com a logo.",
  },
  {
    id: "gastronomia",
    badge: "Food & Bebidas",
    title: "Cafeterias, restaurantes e comércio",
    subtitle: "Miniaturas criativas do seu produto que chamam atenção no balcão e fidelizam clientes.",
    img: "/img/marimat-10-canecas-chaveiro.jpg",
    alt: "Mini canecas chaveiro impressas em 3D com a logo em relevo",
    ideas: [
      "Mini canecas, copos ou miniaturas exclusivas do seu produto",
      "Abridor compacto em chaveiro com o logo em relevo",
      "Plaquinhas de mesa com QR Code para cardápio, Wi-Fi ou Pix",
    ],
    productId: "mini-caneca",
    productLabel: "Mini canecas chaveiro",
    suggestedQty: 50,
    note: "Segmento: Cafeteria / Restaurante / Comércio. Interesse em miniaturas chaveiro ou brindes personalizados.",
  },
];

/* Atalhos curtos, usados na barra de segmentos, nas abas e nos filtros da loja. */
export const FILTERS = [
  { id: "todos", label: "Todos os segmentos" },
  { id: "dentistas", label: "Dentistas" },
  { id: "advogados", label: "Advogados" },
  { id: "celulares", label: "Lojas de celulares" },
  { id: "estetica", label: "Salões e estética" },
  { id: "saude", label: "Farmácias e clínicas" },
  { id: "gastronomia", label: "Cafés e comércio" },
];

export const segLabel = (id: string) => FILTERS.find((f) => f.id === id)?.label ?? "";
