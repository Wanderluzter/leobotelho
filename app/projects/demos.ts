import type { ProjectDemo } from './data';

/**
 * Endereços das demos ao vivo dos projetos de Dados & ML, cada um num projeto próprio da Vercel
 * (o repositório de cada Tech Challenge tem um vercel.json que publica a página de demonstração).
 *
 * Defina as variáveis na Vercel do portfólio (ex. https://techchallenge1-xxxx.vercel.app) e faça
 * um novo deploy, ou escreva o endereço direto no lugar de ''. Enquanto um endereço estiver vazio,
 * o projeto aparece sem a demo, como antes.
 *
 * Cada variável precisa estar escrita por extenso (process.env.NEXT_PUBLIC_...) para o Next.js
 * colocar o valor no build.
 */
const urls: Record<string, string | undefined> = {
  'predictive-nps': process.env.NEXT_PUBLIC_DEMO_NPS_URL || '',
  'literacy-data-pipeline': process.env.NEXT_PUBLIC_DEMO_ALFABETIZACAO_PIPELINE_URL || '',
  'literacy-prediction': process.env.NEXT_PUBLIC_DEMO_ALFABETIZACAO_PREVISAO_URL || '',
  'customer-voice-rag': process.env.NEXT_PUBLIC_DEMO_RAG_URL || '',
  'passos-magicos': process.env.NEXT_PUBLIC_DEMO_PASSOS_MAGICOS_URL || '',
};

/** `{ demo }` para espalhar no projeto quando houver endereço; `{}` quando não houver. */
export function demoFor(slug: string): { demo?: ProjectDemo } {
  const url = (urls[slug] || '').trim().replace(/\/+$/, '');
  return url.startsWith('https://') ? { demo: { url: url + '/', embed: true } } : {};
}
