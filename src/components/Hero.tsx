import { ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { waLink } from '../lib/constants'

const BENEFITS = [
  'Atendimento online',
  'Agendamento simplificado',
  'Segurança e privacidade',
  'Atendimento humanizado',
]

// Slot de mídia — vídeo de fundo full-bleed.
// Defina HERO_VIDEO_URL com o vídeo definitivo (consulta, equipe médica, etc).
// Enquanto vazio, o gradiente de marca (bg-brand-gradient) cobre o fundo.
const HERO_VIDEO_URL = ''

export default function Hero() {
  const primaryCta = waLink('Olá! Gostaria de agendar uma consulta com a Select Vida.')

  return (
    <section id="inicio" className="relative w-full overflow-hidden bg-brand-gradient">
      {/* Vídeo de fundo — slot de mídia, full-bleed. Some quando HERO_VIDEO_URL está vazio,
          deixando o gradiente de marca como base. */}
      {HERO_VIDEO_URL && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          src={HERO_VIDEO_URL}
        />
      )}

      {/* Camadas de overlay — tingem o vídeo com a paleta de marca e garantem contraste */}
      <div className="absolute inset-0 bg-hero-tint mix-blend-multiply" />
      <div className="absolute inset-0 bg-hero-floor" />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-container flex-col justify-center px-6 pb-16 pt-28 sm:px-10 lg:px-16">
        {/* Tagline / status */}
        <div className="mb-6 animate-fade-up lg:mb-8">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 flex-shrink-0 animate-dot-ping rounded-full bg-[#34C77B]" />
            <span className="font-display text-xs uppercase tracking-widest2 text-white/80 sm:text-sm">
              Atendimento médico online
            </span>
          </span>
        </div>

        {/* Heading */}
        <h1 className="animate-fade-up-delay-1 font-display font-extrabold leading-[1.05] tracking-tight text-white text-[clamp(2.4rem,7vw,5.5rem)]">
          <span className="block">Atendimento Médico</span>
          <span className="block">Online com</span>
          <span className="block text-gradient-brand-light">Segurança e Praticidade</span>
        </h1>

        {/* Subtexto */}
        <p className="mt-6 max-w-md animate-fade-up-delay-2 font-sans text-sm leading-relaxed text-white/70 sm:text-base lg:mt-8">
          Converse com profissionais qualificados sem sair de casa. Agende sua consulta online de
          forma simples, rápida e segura.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex animate-fade-up-delay-3 flex-wrap items-center gap-4 sm:gap-6 lg:mt-10">
          <a
            href={primaryCta}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-purple-deep px-5 py-3 font-display text-[11px] font-bold uppercase tracking-widest text-white shadow-brand-lg transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:bg-[#4a2459] sm:px-7 sm:py-4 sm:text-xs"
          >
            <WhatsAppIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            Agendar Consulta pelo WhatsApp
          </a>

          <a
            href="#especialidades"
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 font-display text-[11px] font-bold uppercase tracking-widest text-white transition-all duration-300 ease-brand hover:border-white/60 hover:bg-white/10 sm:px-7 sm:py-4 sm:text-xs"
          >
            Conheça as Especialidades
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <div className="hidden items-center gap-3 sm:flex">
            <ShieldCheck className="h-8 w-8 text-white/50" />
            <div className="font-display text-xs uppercase tracking-wider text-white/60">
              <div>Profissionais</div>
              <div>Verificados</div>
            </div>
          </div>
        </div>

        {/* Benefícios */}
        <ul className="mt-8 flex animate-fade-up-delay-4 flex-wrap gap-x-8 gap-y-3 sm:mt-10 lg:mt-14 lg:gap-x-12">
          {BENEFITS.map((item) => (
            <li key={item} className="flex items-center gap-2.5 font-display text-sm font-semibold text-white/85 sm:text-base">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-purple-soft" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
