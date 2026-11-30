import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  MessageCircle,
  BookOpen,
  Menu,
  X,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Heart,
  Scale,
  Activity,
  CalendarCheck,
  User,
} from 'lucide-react'
import { InstagramSection } from '../components/InstagramSection'

const WHATSAPP_PHONE = '553184759120'
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  'Olá, Ana Luiza! Gostaria de saber mais sobre as consultas nutricionais.'
)}`
const LOGIN_URL = 'https://app.analuizaribeiro.com.br/login'

function InstagramIcon({ size = 20, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)

      const sections = ['home', 'sobre', 'abordagem', 'servicos', 'planos', 'faq']
      const scrollPosition = window.scrollY + 180

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#sobre', label: 'Sobre Mim', id: 'sobre' },
    { href: '#abordagem', label: 'A Abordagem', id: 'abordagem' },
    { href: '#servicos', label: 'Como Funciona', id: 'servicos' },
    { href: '#planos', label: 'Planos', id: 'planos' },
    { href: '#faq', label: 'Dúvidas', id: 'faq' },
  ]

  const faqs = [
    {
      q: 'Como funciona a consulta online?',
      a: 'O atendimento é realizado de forma online, com coleta de informações por anamnese, avaliação nutricional, elaboração do plano alimentar e orientações individualizadas.',
    },
    {
      q: 'Preciso fazer videochamada?',
      a: 'O formato e a dinâmica do atendimento são informados no momento do agendamento, de acordo com a modalidade contratada.',
    },
    {
      q: 'Quando recebo meu plano alimentar?',
      a: 'O plano alimentar é elaborado individualmente e entregue em até três dias úteis após a consulta.',
    },
    {
      q: 'O plano alimentar é personalizado?',
      a: 'Sim. As orientações consideram seu histórico, suas necessidades nutricionais, seus objetivos, sua rotina e suas preferências alimentares.',
    },
    {
      q: 'Posso tirar dúvidas depois da consulta?',
      a: 'Sim. Cada modalidade possui condições específicas de suporte, que são apresentadas antes da contratação.',
    },
    {
      q: 'Como faço para agendar?',
      a: 'Basta clicar no botão de WhatsApp e entrar em contato para receber as informações sobre disponibilidade e contratação.',
    },
  ]

  return (
    <div className="min-h-screen bg-brand-creme text-brand-couve selection:bg-brand-goiaba/30 selection:text-brand-couve font-sans">
      {/* ====================================================================
          1. HEADER INTEGRADO & EDITORIAL
          ==================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#E6E6E9]/95 backdrop-blur-md shadow-sm py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between relative">
          {/* Logo Principal Oficial (Variação 7.1) - posicionada na esquerda com respiro */}
          <a href="#home" className="flex items-center gap-3 group z-10">
            <img
              src="/assets/v2/logos/logotipo_7.1.png"
              alt="Ana Luiza Ribeiro - Nutricionista"
              className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </a>

          {/* Navegação Desktop Centralizada */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2 absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`text-xs uppercase tracking-wider font-semibold px-3 xl:px-4 py-2 rounded-full transition-colors duration-200 relative whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-brand-couve hover:text-brand-goiaba'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-brand-mirtilo rounded-full shadow-sm z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              )
            })}

            <Link
              to="/ebooks"
              className="text-xs uppercase tracking-wider font-semibold px-3 xl:px-4 py-2 rounded-full bg-brand-mirtilo/10 text-brand-mirtilo hover:bg-brand-mirtilo hover:text-white transition-all flex items-center gap-1.5 shadow-2xs whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>E-books</span>
            </Link>
          </nav>

          {/* Ações da Direita: Área do Paciente + Menu Mobile */}
          <div className="flex items-center gap-3 z-10">
            {/* Botão Área do Paciente Desktop */}
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={LOGIN_URL}
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-couve text-white hover:bg-brand-oliva text-xs uppercase tracking-wider font-semibold transition-all shadow-xs hover:shadow-md border border-brand-couve/10"
            >
              <User className="w-3.5 h-3.5 text-brand-carambola" />
              <span>Área do Paciente</span>
            </motion.a>

            {/* Botão Mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="lg:hidden p-2 text-brand-couve hover:text-brand-mexerica transition-colors ml-auto"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile Dropdown */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-brand-aveia border-t border-brand-couve/10 px-6 py-6 shadow-xl"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-brand-couve hover:text-brand-mexerica py-1"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/ebooks"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-mirtilo hover:text-brand-mexerica py-1 flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                E-books & Materiais
              </Link>
              <div className="pt-4 border-t border-brand-couve/10 flex flex-col gap-2.5">
                <a
                  href={LOGIN_URL}
                  className="w-full text-center text-sm font-semibold uppercase tracking-wider py-3 px-4 rounded-full bg-brand-couve text-white hover:bg-brand-oliva transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4 text-brand-carambola" />
                  <span>Área do Paciente</span>
                </a>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-primary w-full text-center text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Agendar Consulta
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </header>

      {/* ====================================================================
          2. HERO IMERSIVO EDITORIAL AMPLO COM FOTO INTEGRADA
          ==================================================================== */}
      <section
        id="home"
        className="relative pt-24 sm:pt-28 md:pt-32 pb-36 sm:pb-40 md:pb-44 lg:pb-44 bg-[#e6e6e8] overflow-hidden"
      >
        {/* FOTO DESKTOP: presença de banner aberto em pé à direita, com fusão suave ao fundo */}
        <div className="hidden lg:flex absolute right-0 bottom-0 top-16 xl:top-12 w-[46%] xl:w-[48%] pointer-events-none select-none z-0 items-end justify-end pr-4 xl:pr-10">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-end justify-end max-h-[720px] h-full"
          >
            <img
              src="/assets/v2/photos/ana_hero_feathered.png"
              alt="Nutricionista Ana Luiza Ribeiro"
              className="max-h-[660px] xl:max-h-[720px] w-auto object-contain object-bottom drop-shadow-[0_12px_36px_rgba(40,77,44,0.06)]"
            />
          </motion.div>
        </div>

        {/* CONTEÚDO EDITORIAL (LADO ESQUERDO) */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="max-w-2xl lg:max-w-xl xl:max-w-2xl flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Título Principal Amplo & Editorial */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl leading-[1.12] text-brand-couve font-editorial-serif mb-6 uppercase"
            >
              Nutrição que respeita a sua individualidade e{' '}
              <span className="font-editorial-italic font-normal text-brand-oliva underline decoration-brand-goiaba underline-offset-8 lowercase">
                transforma sua relação com a alimentação.
              </span>
            </motion.h1>

            {/* Parágrafo Descritivo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-brand-couve/85 font-normal leading-relaxed mb-6 sm:mb-8"
            >
              Cuidar da saúde não precisa significar viver de restrições. Através de uma abordagem individualizada e baseada em ciência, vamos construir estratégias nutricionais que façam sentido para você e para sua rotina.
            </motion.p>

            {/* FOTO NO MOBILE: banner aberto integrado (sem card duro cortado) */}
            <div className="lg:hidden w-full flex justify-center pt-2 pb-0 -mb-6 sm:-mb-8 relative z-10">
              <div className="relative max-w-sm sm:max-w-md w-full flex justify-center">
                <img
                  src="/assets/v2/photos/ana_hero_feathered.png"
                  alt="Nutricionista Ana Luiza Ribeiro"
                  className="max-h-[440px] sm:max-h-[500px] w-auto object-contain block drop-shadow-lg"
                />
              </div>
            </div>

            {/* Botões de Ação Hero com Microinterações */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="pt-2 sm:pt-0 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto relative z-20"
            >
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary w-full sm:w-auto text-base group justify-center shadow-lg hover:shadow-2xl transition-shadow"
              >
                <MessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                Agendar Consulta no WhatsApp
              </motion.a>
              <motion.div
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto"
              >
                <Link
                  to="/ebooks"
                  className="btn-pill-outline w-full sm:w-auto text-base justify-center bg-white/80 hover:bg-white transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-brand-oliva" />
                  Conhecer E-books
                </Link>
              </motion.div>
            </motion.div>

            {/* Micro-credenciais / Badges dos Pilares com Animação Escalonada e Hover */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-brand-couve/10 flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full"
            >
              {/* Badge 1: Verde Oliva sólido */}
              <motion.div
                whileHover={{ scale: 1.06, y: -2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-oliva text-white shadow-xs cursor-default select-none"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-carambola animate-pulse" />
                <span className="text-xs font-semibold tracking-wide">100% Online</span>
                <span className="text-[10px] text-white/80 font-light hidden sm:inline">• Brasil & Exterior</span>
              </motion.div>

              {/* Badge 2: Mexerica Laranja sólido */}
              <motion.div
                whileHover={{ scale: 1.06, y: -2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-mexerica text-white shadow-xs cursor-default select-none"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="text-xs font-semibold tracking-wide">100% Individual</span>
                <span className="text-[10px] text-white/80 font-light hidden sm:inline">• Rotina Real</span>
              </motion.div>

              {/* Badge 3: Goiaba Rosa sólido */}
              <motion.div
                whileHover={{ scale: 1.06, y: -2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-goiaba text-brand-couve shadow-xs font-semibold cursor-default select-none"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-couve" />
                <span className="text-xs tracking-wide">Sem Terrorismo</span>
                <span className="text-[10px] text-brand-couve/85 font-medium hidden sm:inline">• Alimentação com Paz</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Onda Orgânica de Transição para a próxima seção */}
        <div className="absolute -bottom-[1px] left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
          <svg
            className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-24 text-brand-couve"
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
          3. SEÇÃO APRESENTAÇÃO EDITORIAL (FUNDO VERDE COUVE #284D2C)
          ==================================================================== */}
      <section id="sobre" className="pt-10 md:pt-14 pb-20 md:pb-28 bg-brand-couve text-brand-aveia relative overflow-hidden">
        {/* Adesivo 17: Em pé, gigante na parte inferior esquerda da tela verde, saindo da tela e encostando apenas na quina inferior esquerda da foto */}
        <div className="absolute -left-16 sm:-left-20 md:-left-24 -bottom-24 sm:-bottom-32 md:-bottom-36 w-[420px] sm:w-[520px] md:w-[620px] h-[650px] sm:h-[800px] md:h-[950px] pointer-events-none select-none z-0 opacity-80 rotate-[6deg]">
          <img
            src="/assets/v2/stickers/adesivo_17.svg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain object-left-bottom filter brightness-125"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Foto Vertical com cantos arredondados */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative z-10"
            >
              <div className="relative mx-auto max-w-md">
                <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-brand-aveia/20 bg-brand-couve">
                  <img
                    src="/assets/v2/photos/ana_21.png"
                    alt="Nutricionista Ana Luiza Ribeiro"
                    className="w-full h-auto object-cover aspect-[3/4]"
                  />
                </div>

                {/* Selo circular oficial com rotação suave e flutuação */}
                <motion.div
                  animate={{
                    y: [0, -6, 0],
                    rotate: [0, 4, 0, -4, 0]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -bottom-8 -right-6 w-28 h-28 z-20 select-none pointer-events-none"
                >
                  <img
                    src="/assets/v2/stickers/adesivo_2.png"
                    alt="Selo aprovado"
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Conteúdo Editorial */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              {/* Saudação Inicial Autoral */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-aveia font-editorial-serif mb-4 leading-tight">
                Oi, eu sou a Ana Luiza!
              </h2>

              <p className="text-base sm:text-lg text-brand-aveia/90 leading-relaxed mb-4 font-light">
                Se você chegou até aqui, provavelmente já ouviu muito <span className="text-brand-goiaba font-normal">"corta isso"</span>, <span className="text-brand-goiaba font-normal">"proibido aquilo"</span> e <span className="text-brand-goiaba font-normal">"só volta a comer quando emagrecer"</span>.
              </p>

              <p className="text-base sm:text-lg text-brand-carambola italic font-editorial-italic font-normal mb-4">
                Eu acredito exatamente no contrário.
              </p>

              <p className="text-sm sm:text-base text-brand-aveia/85 leading-relaxed mb-4 font-light">
                Dieta não precisa ser sofrimento, e comida não é sua inimiga. Sou nutricionista, pós-graduada em <strong className="font-semibold text-white">Nutrição Clínica: Metabolismo, Prática e Terapia Nutricional</strong>, e acredito que cuidar da saúde vai muito além de seguir uma lista de alimentos permitidos ou proibidos.
              </p>

              <p className="text-sm sm:text-base text-brand-aveia/85 leading-relaxed mb-4 font-light">
                Meu trabalho é unir ciência e acolhimento para entender suas necessidades, seus objetivos e sua rotina, construindo estratégias nutricionais que façam sentido na vida real.
              </p>

              <p className="text-sm sm:text-base text-brand-aveia/85 leading-relaxed mb-4 font-light">
                Quero ajudar você a desenvolver uma relação mais leve com a alimentação, compreender suas escolhas e cuidar da sua saúde sem culpa, medo ou fórmulas prontas.
              </p>

              <p className="text-base sm:text-lg text-brand-carambola font-editorial-italic font-normal mb-8">
                Porque comer bem também deve ser prazeroso.
              </p>

              {/* Bloco de Posicionamento Lindo Preservado */}
              <div className="pt-6 border-t border-white/10 mb-8">
                <div className="inline-block text-xs font-bold uppercase tracking-widest text-brand-carambola mb-2">
                  Nutrição Clínica & Vida Real
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl text-brand-aveia font-editorial-serif leading-[1.15]">
                  Nutrição personalizada para quem quer{' '}
                  <span className="font-editorial-italic text-brand-goiaba">
                    fazer as pazes com a comida
                  </span>
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-primary text-sm shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <MessageCircle className="w-4 h-4" />
                  Conversar com a Ana Luiza
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href="https://instagram.com/aluizanutri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-all border border-white/20"
                >
                  <InstagramIcon size={18} className="text-brand-goiaba" />
                  @aluizanutri
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. SEÇÃO "COMO POSSO AJUDAR" / ÁREAS DE ATUAÇÃO CLÍNICA
          ==================================================================== */}
      <section id="abordagem" className="pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 md:pb-24 bg-brand-mirtilo text-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          {/* Título de Alto Contraste Editorial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-brand-carambola mb-2 sm:mb-3">
              Como posso ajudar
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial-serif text-white">
              Um cuidado nutricional para{' '}
              <span className="font-editorial-italic text-brand-goiaba">
                cada fase da sua saúde.
              </span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/85 leading-relaxed font-light">
              A alimentação participa de diferentes aspectos da saúde. Meu atendimento considera suas necessidades clínicas, seus objetivos e o momento que você está vivendo.
            </p>
          </motion.div>

          {/* Layout Pirâmide Invertida: 3 cards na primeira linha, 2 cards centralizados na segunda linha */}
          <div className="max-w-6xl mx-auto space-y-6 text-left">
            {/* Linha 1: 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1 - Emagrecimento e obesidade */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="p-7 sm:p-8 rounded-3xl bg-brand-aveia text-brand-couve shadow-lg hover:-translate-y-1.5 transition-all duration-300 border border-white/40 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-oliva/15 text-brand-oliva flex items-center justify-center mb-5">
                    <Scale className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-editorial-serif text-brand-oliva mb-3 pb-2 border-b-2 border-brand-oliva/30">
                    Emagrecimento e obesidade
                  </h3>
                  <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                    Estratégias nutricionais individualizadas, com foco na saúde metabólica, preservação da massa muscular e mudanças sustentáveis.
                  </p>
                </div>
              </motion.div>

              {/* Card 2 - Saúde metabólica e diabetes */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="p-7 sm:p-8 rounded-3xl bg-brand-aveia text-brand-couve shadow-lg hover:-translate-y-1.5 transition-all duration-300 border border-white/40 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-mirtilo/15 text-brand-mirtilo flex items-center justify-center mb-5">
                    <Activity className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-editorial-serif text-brand-mirtilo mb-3 pb-2 border-b-2 border-brand-mirtilo/30">
                    Saúde metabólica e diabetes
                  </h3>
                  <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                    Cuidado nutricional voltado ao controle metabólico, prevenção de complicações e melhora da qualidade de vida.
                  </p>
                </div>
              </motion.div>

              {/* Card 3 - Saúde da mulher */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="p-7 sm:p-8 rounded-3xl bg-brand-aveia text-brand-couve shadow-lg hover:-translate-y-1.5 transition-all duration-300 border border-white/40 flex flex-col justify-between md:col-span-2 lg:col-span-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-goiaba/35 text-brand-couve flex items-center justify-center mb-5">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-editorial-serif text-brand-couve mb-3 pb-2 border-b-2 border-brand-goiaba">
                    Saúde da mulher
                  </h3>
                  <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                    Orientação nutricional considerando diferentes fases da vida e necessidades como SOP e menopausa.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Linha 2: 2 Cards Centralizados (mesma largura/tamanho da linha de cima) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Card 4 - Reeducação alimentar e comportamento alimentar */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="p-7 sm:p-8 rounded-3xl bg-brand-aveia text-brand-couve shadow-lg hover:-translate-y-1.5 transition-all duration-300 border border-white/40 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-mexerica/15 text-brand-mexerica flex items-center justify-center mb-5">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-editorial-serif text-brand-mexerica mb-3 pb-2 border-b-2 border-brand-mexerica/30">
                    Reeducação alimentar e comportamento alimentar
                  </h3>
                  <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                    Construção de uma relação mais equilibrada com a comida, sem terrorismo nutricional e restrições desnecessárias.
                  </p>
                </div>
              </motion.div>

              {/* Card 5 - Nutrição em tratamentos para obesidade */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="p-7 sm:p-8 rounded-3xl bg-brand-aveia text-brand-couve shadow-lg hover:-translate-y-1.5 transition-all duration-300 border border-white/40 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-brand-carambola/25 text-brand-couve flex items-center justify-center mb-5">
                    <Activity className="w-6 h-6 text-brand-couve" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-editorial-serif text-brand-couve mb-3 pb-2 border-b-2 border-brand-carambola">
                    Nutrição em tratamentos para obesidade
                  </h3>
                  <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                    Acompanhamento nutricional de pessoas que utilizam medicamentos para o tratamento da obesidade, considerando ingestão alimentar, adequação nutricional e preservação muscular.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-carambola text-brand-couve font-bold text-sm hover:bg-[#d8cc1c] transition-all shadow-lg hover:shadow-2xl"
            >
              <CalendarCheck className="w-4 h-4" />
              Agendar Avaliação Inicial
            </motion.a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SEÇÃO "COMO FUNCIONA / ROTINA NO PLANO" (FUNDO CREME CLARO BOUTIQUE COM AMBIENTAÇÃO EDITORIAL)
          ==================================================================== */}
      <section id="servicos" className="py-24 md:py-32 bg-brand-creme relative overflow-hidden">
        {/* Adesivos Decorativos Oficiais da Marca no Fundo */}
        <div className="absolute -top-10 -right-10 w-52 h-52 opacity-25 pointer-events-none select-none rotate-12">
          <img
            src="/assets/v2/stickers/adesivo_1.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>
        <div className="absolute -bottom-16 -left-16 w-56 h-56 opacity-20 pointer-events-none select-none -rotate-12">
          <img
            src="/assets/v2/stickers/adesivo_4.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-oliva/10 text-brand-oliva text-xs font-bold tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-oliva" />
              Passo a Passo
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial-serif text-brand-couve whitespace-normal sm:whitespace-nowrap">
              Sua rotina também{' '}
              <span className="font-editorial-italic text-brand-oliva">
                entra no plano
              </span>
            </h2>
            <p className="text-sm sm:text-base text-brand-couve/75 mt-4 leading-relaxed font-normal max-w-2xl mx-auto">
              Cada etapa do acompanhamento é desenhada para tornar o processo leve, aplicável e livre de complicação.
            </p>
          </div>

          {/* Cards de Etapas Redesenhados: Fundo Aveia Suave, Destaques da Paleta e Ícones com Contraste Perfeito */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Etapa 1 - Oliva/Couve */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-brand-aveia/60 rounded-3xl p-7 sm:p-8 border border-brand-couve/15 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-oliva text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Scale className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase text-brand-oliva bg-white px-3 py-1.5 rounded-full border border-brand-oliva/20 shadow-xs">
                    01
                  </span>
                </div>
                <h4 className="text-2xl font-editorial-serif text-brand-couve mb-3 group-hover:text-brand-oliva transition-colors">
                  Anamnese Completa
                </h4>
                <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                  Investigação clínica minuciosa: histórico de saúde, sinais e sintomas, exames recentes e sua relação emocional com os alimentos.
                </p>
              </div>
              <div className="pt-6 mt-4 border-t border-brand-couve/10 flex items-center justify-between text-xs font-semibold text-brand-oliva">
                <span>Primeiro Contato</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-oliva" />
              </div>
            </motion.div>

            {/* Etapa 2 - Mirtilo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-brand-aveia/60 rounded-3xl p-7 sm:p-8 border border-brand-couve/15 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-mirtilo text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                    <Activity className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase text-brand-mirtilo bg-white px-3 py-1.5 rounded-full border border-brand-mirtilo/20 shadow-xs">
                    02
                  </span>
                </div>
                <h4 className="text-2xl font-editorial-serif text-brand-couve mb-3 group-hover:text-brand-mirtilo transition-colors">
                  Plano Sob Medida
                </h4>
                <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                  Cardápio construído de acordo com sua rotina, preferências, disponibilidade de cozinhar e orçamento familiar.
                </p>
              </div>
              <div className="pt-6 mt-4 border-t border-brand-couve/10 flex items-center justify-between text-xs font-semibold text-brand-mirtilo">
                <span>Construção Conjunta</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-mirtilo" />
              </div>
            </motion.div>

            {/* Etapa 3 - Mexerica (Guia Prático com ícone de Livro/Guia de Nutrição) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-brand-aveia/60 rounded-3xl p-7 sm:p-8 border border-brand-couve/15 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-mexerica text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <BookOpen className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase text-brand-mexerica bg-white px-3 py-1.5 rounded-full border border-brand-mexerica/20 shadow-xs">
                    03
                  </span>
                </div>
                <h4 className="text-2xl font-editorial-serif text-brand-couve mb-3 group-hover:text-brand-mexerica transition-colors">
                  Guia Prático
                </h4>
                <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                  Tabela prática de substituições para você variar opções em restaurantes, viagens e imprevistos sem sair do foco.
                </p>
              </div>
              <div className="pt-6 mt-4 border-t border-brand-couve/10 flex items-center justify-between text-xs font-semibold text-brand-mexerica">
                <span>Autonomia Real</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-mexerica" />
              </div>
            </motion.div>

            {/* Etapa 4 - Goiaba */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-brand-aveia/60 rounded-3xl p-7 sm:p-8 border border-brand-couve/15 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-goiaba text-brand-couve flex items-center justify-center shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                    <Heart className="w-7 h-7 text-brand-couve" />
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase text-brand-couve bg-white px-3 py-1.5 rounded-full border border-brand-goiaba/40 shadow-xs">
                    04
                  </span>
                </div>
                <h4 className="text-2xl font-editorial-serif text-brand-couve mb-3 group-hover:text-brand-couve transition-colors">
                  Suporte Contínuo
                </h4>
                <p className="text-sm text-brand-couve/80 leading-relaxed font-normal">
                  Canal aberto via WhatsApp para esclarecer dúvidas de rótulos no supermercado e adaptar detalhes semana a semana.
                </p>
              </div>
              <div className="pt-6 mt-4 border-t border-brand-couve/10 flex items-center justify-between text-xs font-semibold text-brand-couve">
                <span>Acompanhamento Próximo</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-goiaba" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. SEÇÃO "PLANOS & MODALIDADES" (CARDS BOUTIQUE COM ADESIVOS OFICIAIS)
          ==================================================================== */}
      <section id="planos" className="py-24 md:py-32 bg-brand-aveia relative overflow-hidden">
        {/* Adesivo Decorativo Sutil de Fundo */}
        <div className="absolute -bottom-10 -left-10 w-52 h-52 opacity-15 pointer-events-none select-none -rotate-12">
          <img
            src="/assets/v2/stickers/adesivo_2.png"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-oliva mb-2 block">
              Investimento no seu Bem-Estar
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial-serif text-brand-couve whitespace-normal sm:whitespace-nowrap">
              Escolha a modalidade{' '}
              <span className="font-editorial-italic text-brand-mexerica">
                ideal para você
              </span>
            </h2>
            <p className="text-sm sm:text-base text-brand-couve/75 mt-3 font-normal max-w-2xl mx-auto">
              Planos pensados para diferentes momentos e necessidades da sua jornada nutricional.
            </p>
          </div>

          {/* Grid Bento Box 3 Colunas: Card 1 e 2 em cima, Card Social embaixo deles, Card 3 estendido na direita */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Card 1: Consulta nutricional individual (Verde Couve Escuro Oficial #284D2C) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-brand-couve text-white rounded-3xl p-7 lg:p-8 shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative border border-white/20"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-couve bg-white px-3.5 py-1 rounded-full">
                    Individual
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-editorial-serif text-white mb-2">
                  Consulta nutricional individual
                </h3>
                <p className="text-sm text-white/85 font-normal mb-6 leading-relaxed">
                  Indicado para: quem deseja uma orientação nutricional individual, sem contratação de retornos.
                </p>
                <div className="space-y-3 text-sm text-white">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Consulta individual de 50 a 60 minutos</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Avaliação e anamnese nutricional</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Elaboração de plano alimentar individualizado</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Entrega do plano em até 3 dias úteis</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Suporte para dúvidas por 7 dias após a entrega</span>
                  </div>
                </div>
              </div>
              <div className="pt-8">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center text-sm block py-3.5 rounded-full bg-white hover:bg-brand-aveia text-brand-couve font-bold transition-colors shadow-md hover:shadow-xl"
                >
                  Saber Valores
                </motion.a>
              </div>
            </motion.div>

            {/* Card 2: Consulta + retorno (Azul Mirtilo Oficial #48679D) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-brand-mirtilo text-white rounded-3xl p-7 lg:p-8 shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative border border-white/20"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-mirtilo bg-white px-3.5 py-1 rounded-full">
                    Com Retorno
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-editorial-serif text-white mb-2">
                  Consulta + retorno
                </h3>
                <p className="text-sm text-white/85 font-normal mb-6 leading-relaxed">
                  Indicado para: quem deseja avaliar a adaptação ao plano alimentar e discutir possíveis ajustes no retorno.
                </p>
                <div className="space-y-3 text-sm text-white">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-goiaba shrink-0 mt-0.5" />
                    <span>Consulta nutricional individual</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-goiaba shrink-0 mt-0.5" />
                    <span>Avaliação nutricional</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-goiaba shrink-0 mt-0.5" />
                    <span>Plano alimentar individualizado</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-goiaba shrink-0 mt-0.5" />
                    <span>Entrega do plano em até 3 dias úteis</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-goiaba shrink-0 mt-0.5" />
                    <span><strong>1 retorno em até 45 dias</strong> após a consulta</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-goiaba shrink-0 mt-0.5" />
                    <span>Suporte para dúvidas por 7 dias após a entrega</span>
                  </div>
                </div>
              </div>
              <div className="pt-8">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center text-sm block py-3.5 rounded-full bg-white hover:bg-brand-aveia text-brand-mirtilo font-bold transition-colors shadow-md hover:shadow-xl"
                >
                  Saber Valores
                </motion.a>
              </div>
            </motion.div>

            {/* Card 3: Acompanhamento nutricional (Laranja Mexerica Solar #E85900 - Destaque Máximo - Em desktop fica na coluna da direita com row-span-2) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:row-span-2 lg:col-start-3 lg:row-start-1 bg-brand-mexerica text-white rounded-3xl p-7 lg:p-8 shadow-2xl relative flex flex-col justify-between hover:scale-[1.01] transition-all duration-300 border-2 border-white/40"
            >
              {/* Adesivo Oficial 3 com balanço sutil orgânico */}
              <motion.div
                animate={{
                  rotate: [6, 10, 6, 2, 6],
                  y: [0, -3, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-6 -right-4 w-20 h-20 md:w-24 md:h-24 pointer-events-none drop-shadow-md z-20"
              >
                <img
                  src="/assets/v2/stickers/adesivo_3.png"
                  alt="Selo Destaque Oficial"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              <div>
                <div className="inline-block bg-white text-brand-mexerica text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm mb-4">
                  ★ Mais Completo
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-editorial-serif text-white mb-2">
                  Acompanhamento nutricional
                </h3>
                <p className="text-sm text-white/85 font-normal mb-6 leading-relaxed">
                  Indicado para: quem deseja um acompanhamento mais próximo, com oportunidades de reavaliar e adaptar as estratégias nutricionais.
                </p>
                <div className="space-y-3.5 text-sm text-white">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Consulta nutricional inicial</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Avaliação e plano alimentar individualizado</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Entrega do plano em até 3 dias úteis</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span><strong>1º retorno em até 45 dias</strong> após a inicial</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span><strong>2º retorno em até 45 dias</strong> após o primeiro</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span><strong>Suporte via WhatsApp</strong> durante o período contratado</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Check-in no período contratado</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Materiais educativos conforme a necessidade</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-carambola shrink-0 mt-0.5" />
                    <span>Reavaliação e ajustes nutricionais contínuos</span>
                  </div>
                </div>
              </div>
              <div className="pt-8">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center text-sm block py-4 rounded-full bg-white hover:bg-brand-aveia text-brand-mexerica font-bold transition-colors shadow-lg hover:shadow-2xl"
                >
                  Garantir Vaga
                </motion.a>
              </div>
            </motion.div>

            {/* Bloco Exclusivo do Projeto Social (Rosa Goiaba Oficial #EEA4C2) - Ocupa as 2 colunas abaixo do Card 1 e 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 bg-brand-goiaba text-white rounded-3xl p-7 lg:p-8 shadow-xl border border-white/40 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/20 mb-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-couve bg-white px-3.5 py-1 rounded-full font-semibold inline-block mb-2 shadow-xs">
                      Projeto Social
                    </span>
                    <h3 className="text-2xl font-editorial-serif text-white">
                      Nutrição também deve ser acessível.
                    </h3>
                  </div>
                  <motion.a
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start sm:self-center text-center text-xs sm:text-sm py-2.5 px-5 rounded-full bg-white hover:bg-brand-aveia text-brand-couve font-bold transition-colors shadow-md hover:shadow-xl shrink-0"
                  >
                    Consultar Vagas Sociais
                  </motion.a>
                </div>

                <p className="text-sm text-white/95 leading-relaxed font-normal mb-5">
                  O cuidado nutricional não deveria ser um privilégio. Por isso, criei uma iniciativa com atendimentos a valor social, para ampliar o acesso à orientação nutricional e incentivar hábitos mais saudáveis.
                </p>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white/90 mb-3">
                    Atendimento nutricional social:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/95 font-medium">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-mirtilo shrink-0" />
                      <span>Atendimento individual de 30 minutos</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-mirtilo shrink-0" />
                      <span>Avaliação nutricional essencial</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-mirtilo shrink-0" />
                      <span>Orientações nutricionais personalizadas</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-mirtilo shrink-0" />
                      <span>Dúvidas por até 3 dias úteis</span>
                    </div>
                    <div className="flex items-center gap-2.5 sm:col-span-2 text-white font-bold">
                      <span className="w-2 h-2 rounded-full bg-brand-mirtilo shrink-0" />
                      <span>Vagas limitadas, conforme disponibilidade</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6.5. SEÇÃO EDITORIAL / FRASE CONCEITUAL & PROVA SOCIAL
          "Alimentação boa é aquela que cabe na sua rotina, no seu bolso e no seu coração"
          ==================================================================== */}
      <section className="py-20 md:py-28 bg-brand-couve text-brand-aveia relative overflow-hidden">
        {/* Elemento de Fundo Texturizado Suave */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <img
            src="/assets/v2/patterns/pattern_1.svg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* Ícone de Aspas Editorial */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-carambola/15 border border-brand-carambola/30 text-brand-carambola">
              <span className="font-editorial-serif text-3xl leading-none">“</span>
            </div>

            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-editorial-serif leading-[1.25] text-brand-aveia max-w-4xl mx-auto">
              Alimentação boa é aquela que cabe na sua{' '}
              <span className="font-editorial-italic text-brand-carambola">rotina</span>, no seu{' '}
              <span className="font-editorial-italic text-brand-goiaba">bolso</span> e no seu{' '}
              <span className="font-editorial-italic text-brand-mexerica">coração</span>.
            </blockquote>

            <div className="pt-4 flex flex-col items-center">
              <div className="w-12 h-0.5 bg-brand-carambola/50 mb-4" />
              <p className="text-sm md:text-base font-semibold tracking-wider uppercase text-brand-aveia">
                Ana Luiza Ribeiro
              </p>
              <p className="text-xs text-brand-aveia/70 font-light mt-1">
                Nutricionista Clínica • CRN-9 38501
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          7. SEÇÃO INSTAGRAM FEED EM TEMPO REAL
          ==================================================================== */}
      <InstagramSection />

      {/* ====================================================================
          8. FAQ ACCORDION BOUTIQUE
          ==================================================================== */}
      <section id="faq" className="pt-8 sm:pt-12 pb-24 md:pb-32 bg-brand-creme relative">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-oliva mb-2 block">
              Tire suas Dúvidas
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial-serif text-brand-couve">
              Perguntas Frequentes
            </h2>
            <p className="text-sm text-brand-couve/75 mt-3 max-w-lg mx-auto font-light">
              Tudo o que você precisa saber sobre o formato das consultas, entrega do planejamento e suporte contínuo.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-brand-oliva/40 shadow-lg ring-1 ring-brand-oliva/20'
                      : 'border-brand-couve/10 shadow-sm hover:border-brand-oliva/30 hover:shadow-md'
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 transition-colors"
                  >
                    <span className={`text-base sm:text-lg font-semibold transition-colors ${
                      isOpen ? 'text-brand-oliva' : 'text-brand-couve'
                    }`}>
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? 'bg-brand-oliva text-brand-aveia rotate-180' : 'bg-brand-aveia/60 text-brand-couve'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 sm:px-8 pb-6 text-sm text-brand-couve/80 leading-relaxed border-t border-brand-aveia/60 pt-4 font-light"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. RODAPÉ DE ALTO PADRÃO BOUTIQUE (COUVE PROFUNDO #284D2C)
          ==================================================================== */}
      <footer className="bg-brand-couve text-brand-aveia pt-20 pb-12 border-t border-brand-couve relative overflow-hidden">
        {/* Marca d'água decorativa sutil */}
        <div className="absolute -bottom-16 -right-16 w-80 h-80 opacity-5 pointer-events-none select-none">
          <img
            src="/assets/v2/stickers/adesivo_3.png"
            alt=""
            className="w-full h-full object-contain filter invert"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            {/* Coluna 1: Marca e Registro */}
            <div className="md:col-span-5 space-y-5">
              <img
                src="/assets/v2/logos/logotipo_v1_1.2.svg"
                alt="Ana Luiza Ribeiro"
                className="h-10 md:h-12 w-auto object-contain"
              />
              <p className="text-sm text-brand-aveia/75 leading-relaxed max-w-sm font-light">
                Nutrição clínica individualizada e baseada em evidências científicas. Cuidado humanizado para transformar sua relação com a comida.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-brand-carambola font-semibold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-carambola" />
                Ana Luiza Ribeiro • CRN-9 38501
              </div>
            </div>

            {/* Coluna 2: Links Rápidos */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-aveia mb-4">
                Navegação
              </h4>
              <ul className="space-y-2.5 text-sm text-brand-aveia/75 font-light">
                <li>
                  <a href="#sobre" className="hover:text-brand-carambola transition-colors">
                    Sobre a Nutricionista
                  </a>
                </li>
                <li>
                  <a href="#abordagem" className="hover:text-brand-carambola transition-colors">
                    A Abordagem Clínica
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-brand-carambola transition-colors">
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a href="#planos" className="hover:text-brand-carambola transition-colors">
                    Planos e Valores
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-brand-carambola transition-colors">
                    Dúvidas Frequentes
                  </a>
                </li>
                <li>
                  <Link to="/ebooks" className="hover:text-brand-carambola transition-colors inline-flex items-center gap-1.5">
                    <span>E-books & Receitas</span>
                    <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-brand-carambola/20 text-brand-carambola">Novo</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Atendimento e Redes */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-aveia mb-4">
                Atendimento
              </h4>
              <p className="text-sm text-brand-aveia/75 font-light leading-relaxed">
                Atendimento 100% Online para todo o Brasil e Exterior por videochamada.
              </p>
              <div className="pt-4 flex flex-col items-start gap-2.5">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-brand-carambola hover:text-brand-couve text-brand-aveia text-xs font-semibold transition-all duration-300 w-auto"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://instagram.com/aluizanutri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-brand-goiaba hover:text-brand-couve text-brand-aveia text-xs font-semibold transition-all duration-300 w-auto"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={16} />
                  <span>@aluizanutri</span>
                </a>
              </div>
            </div>
          </div>

          {/* Linha Inferior Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-aveia/60 gap-4">
            <p>© {new Date().getFullYear()} Ana Luiza Ribeiro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
