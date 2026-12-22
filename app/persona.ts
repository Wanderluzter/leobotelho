/**
 * Endereço do Persona, o app onde o Leo escreve (repo Wanderluzter/persona).
 * Defina NEXT_PUBLIC_PERSONA_URL na Vercel (ex. https://persona-xxxx.vercel.app)
 * ou troque o valor padrão aqui. Enquanto estiver vazio, o convite da página
 * Sobre mim e a demo ao vivo do projeto não aparecem.
 */
export const PERSONA_URL = (process.env.NEXT_PUBLIC_PERSONA_URL || '').replace(/\/+$/, '');
