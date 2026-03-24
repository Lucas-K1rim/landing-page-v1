import { useEffect, useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import {
  BookOpenCheck,
  ChevronDown,
  Gauge,
  MessageCircle,
  Megaphone,
  MonitorSmartphone,
  Moon,
  Rocket,
  Scale,
  Search,
  Sparkles,
  Stethoscope,
  Sun,
  UserRound,
} from 'lucide-react'

const whatsappLink =
  'https://wa.me/?text=Oi%2C%20Lucas!%20Quero%20agendar%20uma%20consultoria%20gratuita%20de%205%20min%20sobre%20Landing%20Page.'

const navLinks = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Preços', href: '#precos' },
]

const benefits = [
  {
    title: 'Site rápido de verdade',
    description: 'Sua página abre rápido e evita que o cliente desista antes de te conhecer.',
    icon: Gauge,
  },
  {
    title: 'Funciona muito bem no celular',
    description: 'A maior parte dos acessos vem do mobile, e a experiência continua clara e fácil de usar.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Texto direto e convincente',
    description: 'Mostramos seu serviço de forma simples, sem enrolação, para ajudar o cliente a decidir.',
    icon: Megaphone,
  },
  {
    title: 'Pronta para o Google',
    description: 'A estrutura já vem organizada para facilitar seu posicionamento nas buscas.',
    icon: Search,
  },
]

const steps = [
  {
    title: 'Conversa inicial',
    detail: 'Entendemos seu negócio, o perfil do cliente e o objetivo da página.',
  },
  {
    title: 'Design e Desenvolvimento',
    detail: 'Criamos o layout e desenvolvemos uma landing page clara, rápida e pronta para vender.',
  },
  {
    title: 'Publicação e ajustes',
    detail: 'Colocamos no ar e fazemos melhorias com base no que acontece na prática.',
  },
]

const featuredModels = [
  {
    title: 'Clínica de Estética',
    subtitle: 'Página para agendar avaliações e atrair novos pacientes em todos os lugares.',
    icon: Stethoscope,
  },
  {
    title: 'Escritório de Advocacia',
    subtitle: 'Landing page para gerar contatos qualificados de consultoria jurídica.',
    icon: Scale,
  },
  {
    title: 'Infoproduto',
    subtitle: 'Página de vendas para mentoria digital com foco em conversão.',
    icon: BookOpenCheck,
  },
]

const faqItems = [
  {
    question: 'Quanto tempo demora para lançar?',
    answer:
      'Projetos padrão são entregues entre 7 e 14 dias úteis, variando conforme escopo e volume de revisões.',
  },
  {
    question: 'Preciso de hospedagem?',
    answer:
      'Podemos configurar sua infraestrutura atual ou indicar uma stack de hospedagem veloz e escalável.',
  },
  {
    question: 'Vocês também cuidam da copy?',
    answer:
      'Sim. Criamos copy estratégica com foco em clareza da oferta, prova de valor e objecões de compra.',
  },
  {
    question: 'A página fica pronta para anúncios?',
    answer:
      'Entregamos estrutura pronta para tráfego pago, com eventos de conversão e rastreamento de performance.',
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <Motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeInUp}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/10 px-4 py-1 text-xs uppercase tracking-[0.18em] text-violet-200">
        <Sparkles size={14} className="text-cyan-300" />
        {eyebrow}
      </span>
      <h2 className="mt-6 text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
      <p className="mt-4 text-base text-zinc-300 md:text-lg">{subtitle}</p>
    </Motion.div>
  )
}

function Navbar({ isLight, toggleTheme }) {
  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        isLight ? 'border-slate-200/80 bg-white/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)]' : 'border-white/10 bg-[#0a0a0a]/75'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <a href="#" className="flex items-center gap-2 text-lg font-bold tracking-wide text-white">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.8)]" />
          Lorem Ipsum
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium tracking-wide text-zinc-300 transition hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition hover:scale-105 hover:border-cyan-400/60"
            aria-label={isLight ? 'Ativar tema escuro' : 'Ativar tema claro'}
          >
            {isLight ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            Falar com Lucas
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-20 md:px-8 md:pt-28">
      <div className="hero-glow-cyan" />
      <div className="hero-glow-violet" />
      <Motion.div
        className="mx-auto max-w-4xl text-center"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <span className="availability-badge inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-4 py-1 text-xs font-medium tracking-wide text-emerald-300">
          <span className="availability-dot h-2 w-2 rounded-full bg-emerald-400" />
          Disponível para novos projetos
        </span>
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
          Criamos landing pages claras e rápidas para transformar visitas em clientes.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-xl">
          Você explica seu serviço com clareza, passa confiança e recebe mais contatos certos.
        </p>
        <Motion.a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="pulse-ring mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-violet-400 to-cyan-400 px-8 py-3 text-base font-semibold text-white shadow-[0_14px_45px_rgba(139,92,246,0.35)]"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <Rocket size={18} />
          Conversar no WhatsApp
        </Motion.a>
      </Motion.div>
    </section>
  )
}

function BenefitsGrid() {
  return (
    <section id="servicos" className="mx-auto w-full max-w-6xl px-4 py-20 md:px-8">
      <SectionTitle
        eyebrow="Vantagens"
        title="Por que escolher a Lorem Ipsum"
        subtitle="Tudo foi pensado para facilitar a decisão do seu cliente e aumentar seus contatos."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {benefits.map((item, index) => {
          const Icon = item.icon

          return (
            <Motion.article
              key={item.title}
              custom={0.08 * index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={fadeInUp}
              className="glass-card interactive-card group rounded-2xl p-6"
            >
              <div className="mb-5 inline-flex rounded-xl bg-violet-500/15 p-3 text-cyan-300 transition group-hover:bg-cyan-500/20">
                <Icon size={22} />
              </div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.description}</p>
            </Motion.article>
          )
        })}
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section id="portfolio" className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8">
      <SectionTitle
        eyebrow="Método"
        title="Processo de 3 Passos"
        subtitle="Um processo simples, rápido e sem complicação."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <Motion.div
            key={step.title}
            custom={0.1 * index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={fadeInUp}
            className="glass-card rounded-2xl p-6"
          >
            <span className="step-badge inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold">
              {index + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{step.detail}</p>
          </Motion.div>
        ))}
      </div>
    </section>
  )
}

function SocialProof() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8">
      <SectionTitle
        eyebrow="Modelos em Destaque"
        title="Nossos Modelos Conceito"
        subtitle="Exemplos de páginas que criamos para nichos com alta procura aqui no DF."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {featuredModels.map((model, index) => {
          const Icon = model.icon

          return (
            <Motion.article
              key={model.title}
              custom={0.1 * index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={fadeInUp}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-5 inline-flex rounded-xl bg-violet-500/15 p-3 text-cyan-300">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-semibold text-white">{model.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{model.subtitle}</p>
            </Motion.article>
          )
        })}
      </div>
    </section>
  )
}

function TeamSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8">
      <SectionTitle
        eyebrow="Quem Somos"
        title="Por Trás da Lorem Ipsum"
        subtitle="Atendimento próximo, linguagem simples e foco total no seu resultado."
      />
      <Motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="glass-card team-card mx-auto mt-10 max-w-4xl rounded-2xl p-7 md:p-10"
      >
        <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-violet-300/35 bg-violet-500/20 text-violet-200">
            <UserRound size={24} />
          </div>
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-cyan-300/35 bg-cyan-500/20 text-cyan-200">
            <UserRound size={24} />
          </div>
        </div>
        <p className="text-center text-base leading-relaxed text-slate-100 md:text-lg">
          Olá, sou o Lucas, estudante de Ciência da Computação e responsável pelo desenvolvimento.
          Minha parceira cuida do design e da escrita da página para deixar tudo claro e convincente.
          Nosso objetivo é simples: criar uma landing page bonita, direta e que gere clientes de verdade,
          com atendimento humano do começo ao fim.
        </p>
      </Motion.div>
    </section>
  )
}

function FAQ() {
  const [openItem, setOpenItem] = useState(0)

  const toggleItem = (index) => {
    setOpenItem((current) => (current === index ? -1 : index))
  }

  return (
    <section id="precos" className="mx-auto w-full max-w-4xl px-4 py-20 md:px-8">
      <SectionTitle
        eyebrow="Dúvidas"
        title="Perguntas Frequentes"
        subtitle="Respostas rápidas para você entender como funciona antes de começar."
      />
      <div className="mt-12 space-y-4">
        {faqItems.map((item, index) => {
          const isOpen = openItem === index

          return (
            <Motion.div
              key={item.question}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="glass-card overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => toggleItem(index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-white md:text-base">{item.question}</span>
                <ChevronDown
                  size={18}
                  className={`text-cyan-300 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <p className="overflow-hidden px-5 pb-5 text-sm leading-relaxed text-zinc-300">{item.answer}</p>
              </div>
            </Motion.div>
          )
        })}
      </div>
    </section>
  )
}

function Footer() {
  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <footer id="contato" className="border-t border-white/10 px-4 py-10 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
        <p className="text-sm text-zinc-400">© {year} Lorem Ipsum. Todos os direitos reservados.</p>
        <p className="text-sm font-medium text-cyan-300">Seu negócio bem apresentado, com mais confiança e mais clientes.</p>
        <div className="flex items-center gap-5 text-sm text-zinc-300">
          <a href="#" className="transition hover:text-violet-300">
            LinkedIn
          </a>
          <a href="#" className="transition hover:text-violet-300">
            Behance
          </a>
          <a href="#" className="transition hover:text-violet-300">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [isLight, setIsLight] = useState(() => window.localStorage.getItem('lpelite-theme') === 'light')

  useEffect(() => {
    window.localStorage.setItem('lpelite-theme', isLight ? 'light' : 'dark')
    document.body.setAttribute('data-theme', isLight ? 'light' : 'dark')
  }, [isLight])

  return (
    <div
      className={`theme-transition relative min-h-screen overflow-x-clip ${
        isLight ? 'theme-light bg-[#f8fafc] text-slate-900' : 'bg-[#0a0a0a] text-zinc-100'
      }`}
    >
      <Navbar isLight={isLight} toggleTheme={() => setIsLight((current) => !current)} />
      <main>
        <Hero />
        <BenefitsGrid />
        <ProcessSection />
        <TeamSection />
        <SocialProof />
        <FAQ />
      </main>
      <Footer />
      <Motion.a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(16,185,129,0.45)]"
      >
        <MessageCircle size={18} />
        WhatsApp
      </Motion.a>
    </div>
  )
}

export default App
