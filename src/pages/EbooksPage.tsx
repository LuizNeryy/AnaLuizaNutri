import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen,
  ArrowLeft,
  MessageCircle,
  Sparkles,
  Bell,
  CheckCircle2,
  User,
} from 'lucide-react'

const WHATSAPP_PHONE = '553184759120'
const LOGIN_URL = 'https://app.analuizaribeiro.com.br/login'

export function EbooksPage() {
  function openWhatsApp(msg?: string) {
    const text =
      msg ||
      'Olá, Ana Luiza! Acessei sua página de materiais e gostaria de saber quando sairão novos e-books.'
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <div className="min-h-screen bg-brand-creme text-brand-couve selection:bg-brand-goiaba/30 selection:text-brand-couve font-sans overflow-x-hidden flex flex-col justify-between">
      <div>
        {/* ====================================================================
            1. HEADER BOUTIQUE COM VOLTAR AO INÍCIO & LOGO OFICIAL
            ==================================================================== */}
        <header className="sticky top-0 z-50 bg-[#E6E6E9]/95 backdrop-blur-md shadow-xs border-b border-brand-couve/10 py-3.5 transition-all">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-brand-couve hover:text-brand-mexerica transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-brand-couve/10 group-hover:bg-brand-mexerica group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <span className="hidden sm:inline">Voltar ao Início</span>
            </Link>

            <Link to="/" className="flex items-center gap-3">
              <img
                src="/assets/v2/logos/logotipo_7.1.png"
                alt="Ana Luiza Ribeiro - Nutricionista"
                className="h-9 md:h-11 w-auto object-contain transition-transform hover:scale-[1.02]"
              />
            </Link>

            <div className="flex items-center gap-2.5">
              <a
                href={LOGIN_URL}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-brand-couve hover:bg-brand-oliva text-white text-xs font-semibold uppercase tracking-wider shadow-xs hover:shadow-md transition-all active:scale-95"
              >
                <User className="w-3.5 h-3.5 text-brand-carambola" />
                <span className="hidden sm:inline">Área do Paciente</span>
              </a>

              <button
                onClick={() =>
                  openWhatsApp(
                    'Olá, Ana Luiza! Estou na página de e-books e gostaria de tirar uma dúvida.'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-mirtilo hover:bg-brand-mirtilo/90 text-white text-xs font-semibold shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>
            </div>
          </div>
        </header>

        {/* ====================================================================
            2. HERO EDITORIAL (MANTIDO CONFORME APROVADO)
            ==================================================================== */}
        <section className="relative pt-14 pb-20 md:pt-20 md:pb-28 bg-[#e6e6e8] overflow-hidden">
          {/* Adesivo Decorativo Oficial 1 no Fundo */}
          <div className="absolute -right-12 -top-12 md:-right-8 md:-top-8 w-60 h-60 md:w-80 md:h-80 opacity-15 pointer-events-none select-none rotate-12">
            <img
              src="/assets/v2/stickers/adesivo_1.png"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>

          <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-oliva text-white text-xs font-semibold uppercase tracking-wider mb-6 shadow-xs"
            >
              <BookOpen className="w-3.5 h-3.5 text-brand-carambola" />
              <span>Biblioteca Digital & Materiais</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-editorial-serif text-brand-couve leading-[1.12] mb-6"
            >
              Autonomia, ciência e sabor{' '}
              <span className="font-editorial-italic text-brand-oliva underline decoration-brand-goiaba underline-offset-8">
                para a sua rotina real.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-brand-couve/85 font-normal max-w-3xl mx-auto leading-relaxed"
            >
              Materiais desenvolvidos com embasamento científico e linguagem acolhedora para você construir uma relação leve com o seu prato no dia a dia.
            </motion.p>
          </div>

          {/* Onda Orgânica de Transição */}
          <div className="absolute -bottom-[1px] left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
            <svg
              className="relative block w-full h-8 sm:h-12 md:h-16 text-brand-creme"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
            >
              <path
                d="M0,45 C320,115 540,-5 860,50 C1140,105 1320,15 1440,55 L1440,120 L0,120 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </section>

        {/* ====================================================================
            3. ÁREA DE MATERIAIS EM PREPARAÇÃO / COMING SOON EDITORIAL
            ==================================================================== */}
        <main className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-brand-aveia/70 rounded-[2.5rem] p-8 sm:p-12 md:p-14 border border-brand-couve/10 shadow-lg text-center relative overflow-hidden"
          >
            {/* Adesivo Oficial 4 no Canto Superior */}
            <div className="absolute -top-4 -right-4 w-20 h-20 md:w-28 md:h-28 pointer-events-none select-none rotate-6 opacity-70">
              <img
                src="/assets/v2/stickers/adesivo_4.png"
                alt="Adesivo Oficial"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-oliva/10 border border-brand-oliva/20 flex items-center justify-center text-brand-oliva mx-auto mb-6 shadow-xs">
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-brand-oliva" />
            </div>

            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-oliva bg-brand-oliva/10 px-4 py-1.5 rounded-full mb-4">
              Em Desenvolvimento
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-editorial-serif text-brand-couve mb-4 leading-snug">
              Novos materiais estão sendo{' '}
              <span className="font-editorial-italic text-brand-oliva">
                preparados com carinho.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-brand-couve/80 max-w-xl mx-auto leading-relaxed mb-8 font-light">
              No momento, não temos e-books disponíveis para aquisição imediata. Nossos guias práticos, receitas e materiais educativos estão em fase de elaboração com base em ciência e na vida real.
            </p>

            {/* Destaques do que vem por aí */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left mb-10">
              <div className="p-4 rounded-2xl bg-white/70 border border-brand-couve/10">
                <CheckCircle2 className="w-4 h-4 text-brand-oliva mb-2" />
                <p className="text-xs font-bold text-brand-couve">Guia Prático</p>
                <p className="text-[11px] text-brand-couve/70 mt-0.5">Montagem de pratos inteligentes para a rotina.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/70 border border-brand-couve/10">
                <CheckCircle2 className="w-4 h-4 text-brand-mirtilo mb-2" />
                <p className="text-xs font-bold text-brand-couve">Substituições</p>
                <p className="text-[11px] text-brand-couve/70 mt-0.5">Como comer bem em viagens e restaurantes.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/70 border border-brand-couve/10">
                <CheckCircle2 className="w-4 h-4 text-brand-mexerica mb-2" />
                <p className="text-xs font-bold text-brand-couve">Sem Restrições</p>
                <p className="text-[11px] text-brand-couve/70 mt-0.5">Alimentação com prazer e sem terrorismo.</p>
              </div>
            </div>

            {/* Botões de Ação */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() =>
                  openWhatsApp(
                    'Olá, Ana Luiza! Gostaria de ser avisado(a) assim que você lançar novos e-books e materiais educativos.'
                  )
                }
                className="btn-pill-primary w-full sm:w-auto text-xs sm:text-sm px-8 py-4 shadow-md hover:shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Bell className="w-4 h-4" />
                <span>Quero ser avisado(a) no WhatsApp</span>
              </button>

              <Link
                to="/"
                className="btn-pill-outline w-full sm:w-auto text-xs sm:text-sm px-6 py-4 flex items-center justify-center gap-2 bg-white/80 hover:bg-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar à Página Inicial</span>
              </Link>
            </div>
          </motion.div>
        </main>
      </div>

      {/* ====================================================================
          4. FOOTER OFICIAL SINCRONIZADO COM A MARCA
          ==================================================================== */}
      <footer className="bg-brand-couve text-brand-aveia pt-14 pb-10 border-t border-brand-couve relative overflow-hidden mt-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="text-xl font-editorial-serif text-brand-aveia mb-1">
              Ana Luiza Ribeiro
            </h4>
            <p className="text-xs text-brand-aveia/70 font-light">
              Nutricionista Clínica • CRN 38501 • Atendimento 100% Online
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <Link to="/" className="text-brand-aveia/80 hover:text-brand-carambola transition-colors">
              Página Inicial
            </Link>
            <span className="text-brand-aveia/40">•</span>
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-aveia/80 hover:text-brand-carambola transition-colors"
            >
              WhatsApp
            </a>
            <span className="text-brand-aveia/40">•</span>
            <a
              href="https://instagram.com/aluizanutri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-aveia/80 hover:text-brand-carambola transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 pt-6 border-t border-white/10 text-center sm:text-left text-[11px] text-brand-aveia/50 font-light">
          © {new Date().getFullYear()} Ana Luiza Ribeiro Nutricionista. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  )
}
