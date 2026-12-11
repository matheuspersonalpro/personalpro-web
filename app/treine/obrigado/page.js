import Obrigado from './Obrigado';

// Página de volta do pagamento: o link recorrente do Asaas (LINK_PAGAMENTO, em
// ../dados.js) tem como "URL de sucesso" https://personalx.app.br/treine/obrigado/
//
// Fora da busca: só faz sentido pra quem acabou de pagar. O canonical aponta
// pra ela mesma, e não pra /treine/ (que é o que o layout da pasta define).
export const metadata = {
  title: 'Assinatura confirmada | Consultoria com Matheus Barbosa',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://personalx.app.br/treine/obrigado/' },
};

export default function Page() {
  return <Obrigado />;
}
