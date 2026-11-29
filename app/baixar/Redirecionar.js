'use client';
import { useEffect } from 'react';

// Abre a loja certa pelo aparelho. Computador (ou aparelho desconhecido) fica
// na página com os dois botões.
export default function Redirecionar({ apple, play }) {
  useEffect(() => {
    const ua = navigator.userAgent || '';
    const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    if (ios) window.location.replace(apple);
    else if (/Android/i.test(ua)) window.location.replace(play);
  }, [apple, play]);
  return null;
}
