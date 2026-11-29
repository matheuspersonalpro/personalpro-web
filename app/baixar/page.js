import { LOJA_APPLE, LOJA_PLAY, OG_IMAGEM } from '@/lib/seo';
import Redirecionar from './Redirecionar';

// Link da bio do Instagram (Matheus 29/11/2026): no iPhone vai pra App Store,
// no Android pro Google Play; no computador mostra os dois botões.
export const metadata = {
  title: 'Baixe o Personal X',
  description: 'App para personal trainer: treinos, alunos e cobrança num lugar só. 30 dias grátis.',
  alternates: { canonical: '/baixar/' },
  // Faixa "Abrir na App Store" do Safari no iPhone (Smart App Banner), só nesta página.
  itunes: { appId: '6782193425' },
  openGraph: { title: 'Baixe o Personal X', description: '30 dias grátis, alunos ilimitados.', url: '/baixar/', images: [OG_IMAGEM] },
};

export default function Baixar() {
  return (
    <main className="min-h-full flex flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <Redirecionar apple={LOJA_APPLE} play={LOJA_PLAY} />
      <h1 className="font-[family-name:var(--font-sora)] text-3xl font-semibold">Baixe o Personal X</h1>
      <p className="max-w-sm text-white/70">30 dias grátis, alunos ilimitados.</p>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <a href={LOJA_APPLE} className="rounded-xl bg-[#C6F432] px-5 py-3 font-semibold text-[#0A0B0D]">Baixar na App Store</a>
        <a href={LOJA_PLAY} className="rounded-xl border border-white/20 px-5 py-3 font-semibold">Baixar no Google Play</a>
      </div>
    </main>
  );
}
