/* Pix estático (BR Code, padrão EMV do Banco Central).
   Não usa API externa: o código "copia e cola" é montado aqui e o app do banco
   do cliente lê direto. A confirmação do pagamento chega no app do recebedor. */

export type PixInput = {
  chave: string;
  nome: string;
  cidade: string;
  valor?: number;
  txid?: string;
};

const tlv = (id: string, value: string) => id + String(value.length).padStart(2, "0") + value;

const ascii = (s: string, max: number) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\x20-\x7E]/g, "")
    .toUpperCase()
    .trim()
    .slice(0, max);

export function crc16(str: string) {
  let crc = 0xffff;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/* Telefone vira chave no formato +55DDDNUMERO. */
export function chaveTelefone(raw: string) {
  const d = raw.replace(/\D/g, "");
  return "+" + (d.startsWith("55") ? d : "55" + d);
}

export function pixPayload({ chave, nome, cidade, valor, txid }: PixInput) {
  const conta = tlv("00", "br.gov.bcb.pix") + tlv("01", chave);
  let p =
    tlv("00", "01") +
    tlv("26", conta) +
    tlv("52", "0000") +
    tlv("53", "986");
  if (valor && valor > 0) p += tlv("54", valor.toFixed(2));
  p +=
    tlv("58", "BR") +
    tlv("59", ascii(nome, 25) || "RECEBEDOR") +
    tlv("60", ascii(cidade, 15) || "BRASIL") +
    tlv("62", tlv("05", ascii(txid || "***", 25) || "***"));
  p += "6304";
  return p + crc16(p);
}
