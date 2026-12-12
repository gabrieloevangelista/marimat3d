/* Configuração do site.
   whatsapp: DDI + DDD + número, só dígitos. Ex.: 5511999999999
   pricesPlaceholder: true enquanto os preços forem provisórios */
export const CONFIG = {
  whatsapp: "5511965066820",
  instagram: "marimat3d",
  natal: "12-25",
  skeletonMs: 400,
  pricesPlaceholder: true,
  /* Pix estático. A chave é o telefone. Nome e cidade aparecem no app do banco ao pagar. */
  pix: {
    chave: "+5511965066820",
    nome: "Marimat Personalizados 3D",
    cidade: "Sao Paulo",
  },
};

export const waLink = (msg: string) =>
  "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg);
