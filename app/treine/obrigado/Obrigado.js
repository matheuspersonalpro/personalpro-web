'use client';

// Depois do pagamento. Três coisas, nessa ordem:
// 1. Confirmar que deu certo (quem pagou fica inseguro até ver isso).
// 2. Dizer onde está o acesso: o link vai pro e-mail usado no checkout do
//    Asaas (PersonalPro PR #1246). Spam é o lugar mais comum de sumir.
// 3. Avisar o Matheus no WhatsApp, com as respostas do quiz que ficaram
//    guardadas no navegador (../respostas.js). Sem elas (outro aparelho, aba
//    anônima, armazenamento bloqueado), a mensagem sai só com o essencial.

import { useEffect, useState } from 'react';
import { WHATSAPP, CREF } from '../dados';
import { lerRespostas, linhasRespostas } from '../respostas';

function mensagem(r) {
  const nome = typeof r?.nome === 'string' ? r.nome.trim() : '';
  const linhas = linhasRespostas(r);
  return [
    nome
      ? `Olá Matheus! Sou ${nome} e acabei de assinar a consultoria.`
      : 'Olá Matheus! Acabei de assinar a consultoria.',
    ...(linhas.length ? ['', ...linhas] : []),
  ].join('\n');
}

const link = (r) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem(r))}`;

export default function Obrigado() {
  // Começa sem as respostas (o HTML estático é igual pra todo mundo) e lê o
  // navegador depois de montar.
  const [href, setHref] = useState(() => link(null));
  const [nome, setNome] = useState('');
  useEffect(() => {
    const r = lerRespostas();
    if (!r) return;
    setHref(link(r));
    if (typeof r.nome === 'string') setNome(r.nome.trim().split(/\s+/)[0] || '');
  }, []);

  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col px-5 pb-10 pt-14 sm:px-6 sm:pt-20">
      <div aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-on-accent">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
          strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </div>

      <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.14em] text-accent">Assinatura confirmada</p>
      <h1 className="mt-2 text-[2.1rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
        {nome ? `Tudo certo, ${nome}. Você está dentro.` : 'Tudo certo. Você está dentro.'}
      </h1>
      <p className="mt-4 text-[17px] leading-relaxed text-[#C9CDD3]">
        Daqui pra frente eu monto o seu treino a partir das suas respostas e acompanho cada semana.
      </p>

      <div className="mt-8 rounded-[20px] bg-surface p-5 ring-1 ring-white/[0.06]">
        <p className="text-base font-semibold text-ink">Seu acesso está no seu e-mail</p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">
          O link de acesso ao app foi enviado pro e-mail que você usou no pagamento.
          Não achou? Olha no spam e na aba Promoções.
        </p>
      </div>

      <a href={href}
        className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-[16px] bg-accent px-4 text-base font-bold text-on-accent transition hover:bg-accent-hover active:scale-[0.98] motion-reduce:active:scale-100">
        Avisar o Matheus no WhatsApp
      </a>
      <p className="mt-3 text-center text-[13px] leading-snug text-ink-3">
        Me avisa que você assinou e já começamos. 💪🏻
      </p>

      <footer className="mt-auto pt-14 text-[13px] text-ink-3">
        Matheus Barbosa · {CREF}
        <span className="mx-1.5">·</span>
        <a href="/treine/" className="whitespace-nowrap text-ink-2 underline decoration-white/20 underline-offset-4 hover:text-ink">Voltar pra página</a>
      </footer>
    </main>
  );
}
