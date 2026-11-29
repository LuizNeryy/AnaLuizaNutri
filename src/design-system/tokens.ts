/**
 * Design Tokens Oficiais - Ana Luiza Ribeiro Nutricionista
 * Fonte da verdade sincronizada com a Identidade Visual oficial.
 */

export const brandColors = {
  couve: '#284D2C', // Primária / Verde Escuro Profundo (RGB: 40, 77, 44)
  oliva: '#5E6B1E', // Secundária / Verde Acentos & Natureza (RGB: 94, 107, 30)
  aveia: '#EFE9D2', // Creme / Sand Fundo Principal (RGB: 239, 233, 210)
  mexerica: '#E85900', // Solar / Laranja CTA & Destaques de Ação (RGB: 232, 89, 0)
  carambola: '#C4B818', // Amarelo Ouro / Luz & Detalhes (RGB: 196, 184, 24)
  goiaba: '#EEA4C2', // Rosa Blush / Acolhimento & Suavidade (RGB: 238, 164, 194)
  mirtilo: '#48679D', // Azul Clínico / Confiança & Métricas (RGB: 72, 103, 157)
  creme: '#FAF8F2', // Fundo base suave da aplicação
} as const

export type BrandColor = keyof typeof brandColors

export const brandFonts = {
  title: 'Charles Rosie, serif',
  body: 'Maxima Nouva, sans-serif',
  details: 'Mairo, sans-serif',
  rustic: 'Austral Slab Rough, serif',
} as const

/**
 * Presets de animação suaves com Framer Motion
 * Respeitam a elegância e ritmo humanizado da marca
 */
export const motionPresets = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
  fadeInUp: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
  fadeInScale: {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
  staggerContainer: (staggerChildren = 0.1, delayChildren = 0.1) => ({
    initial: {},
    animate: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  }),
} as const
