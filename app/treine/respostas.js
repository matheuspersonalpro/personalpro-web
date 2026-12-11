// As respostas do quiz, guardadas no navegador ANTES de ir pro pagamento.
//
// Quem assina sai da página (checkout do Asaas) e volta em /treine/obrigado/.
// Lá, o botão do WhatsApp manda pro Matheus as mesmas respostas do quiz, pra
// ele já começar sabendo objetivo, dias e lugar. Sem isso a pessoa chegaria
// só com "acabei de assinar" e a conversa recomeçaria do zero.
//
// Tudo em try/catch: aba anônima, armazenamento bloqueado ou cheio fazem o
// localStorage lançar erro, e nada disso pode travar o pagamento nem a página
// de obrigado. Sem as respostas, a mensagem sai só com o "acabei de assinar".

const CHAVE = 'treine.respostas';

/** @param {{nome:string, objetivo?:string, dias?:string, onde?:string, plano?:string}} r */
export function salvarRespostas(r) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify({ ...r, em: Date.now() }));
  } catch {
    // Sem armazenamento: segue pro pagamento do mesmo jeito.
  }
}

export function lerRespostas() {
  try {
    const r = JSON.parse(window.localStorage.getItem(CHAVE) || 'null');
    return r && typeof r === 'object' ? r : null;
  } catch {
    return null;
  }
}

// As linhas de resposta, no mesmo formato da mensagem do quiz.
export function linhasRespostas(r) {
  return [
    r?.objetivo && `Objetivo: ${r.objetivo}`,
    r?.dias && `Dias por semana: ${r.dias}`,
    r?.onde && `Onde treino: ${r.onde}`,
    r?.plano && `Plano: ${r.plano}`,
  ].filter(Boolean);
}
