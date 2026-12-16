// A "Minha página" do personal mora na raiz: personalx.app.br/<slug>
// (pedido do Matheus em 16/12/2026; o /p/<slug> saiu). O Hosting serve o
// arquivo estático primeiro e só cai no rewrite quando nada bate, então as
// rotas do site continuam do site. O rewrite é estreito: um segmento só
// (letras, números, hífen), com /obrigado ou /evento opcionais. Arquivos
// (com ponto), /_next e caminhos mais fundos nunca chegam na função.
// O servidor (PersonalPro functions/paginaRegras.js) recusa como endereço
// toda rota de primeiro nível deste site (RESERVADOS).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url), 'utf8')).hosting;
const regraPagina = cfg.rewrites.find((r) => r.function && r.function.functionId === 'paginaPublica');
const re = new RegExp(regraPagina.regex);

test('a regra da página é a última e não há mais /p/**', () => {
  assert.equal(cfg.rewrites.at(-1), regraPagina);
  assert.ok(!cfg.rewrites.some((r) => r.source === '/p/**'));
});

test('o rewrite pega só /<slug>[/obrigado|/evento]', () => {
  for (const c of ['/ana-souza', '/ana-souza/', '/ana-souza/obrigado', '/ana-souza/obrigado/', '/ana-souza/evento/', '/Ana-Souza/']) {
    assert.ok(re.test(c), c);
  }
  for (const c of ['/', '/p/ana-souza/', '/ana-souza/outra/', '/ana-souza/obrigado/x', '/_next/static/a.js', '/robots.txt',
    '/favicon.png', '/.well-known/assetlinks.json', '/en/invite/', '/es/terminos/', '/treine/x/y/', '/ana_souza/']) {
    assert.ok(!re.test(c), c);
  }
});

// As rotas de primeiro nível do site (app/ e public/): têm de estar na lista
// de reservados do servidor. Se esta lista mudar, atualize RESERVADOS lá.
const RESERVADAS_NO_SERVIDOR = ['baixar', 'convite', 'dashboard', 'en', 'es', 'i', 'login', 'privacidade', 'termos', 'treine',
  'app', 'como-tirar', 'marca', 'prova', '404'];
test('toda rota de primeiro nível sem ponto está na lista de reservados do servidor', () => {
  const pastas = (d) => readdirSync(new URL(d, import.meta.url)).filter((n) => statSync(new URL(d + n, import.meta.url)).isDirectory());
  const rotas = [...pastas('../app/'), ...pastas('../public/')].filter((n) => /^[a-z0-9-]+$/.test(n));
  for (const r of rotas) assert.ok(RESERVADAS_NO_SERVIDOR.includes(r), `${r}: reserve no servidor (paginaRegras.RESERVADOS) e aqui`);
});
