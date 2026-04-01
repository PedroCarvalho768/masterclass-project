import Link from "next/link";

const navLinks = [
  { href: "#publico-alvo", label: "Para Quem é" },
  { href: "#areas", label: "Áreas" },
  { href: "#beneficios", label: "Benefícios" },
];

const targetAudience = [
  {
    icon: "🎓",
    title: "Recém-Formados",
    description:
      "Você acabou de sair da faculdade e quer aprender a gestão real do consultório ou clínica",
  },
  {
    icon: "🚀",
    title: "Iniciantes em Gestão",
    description:
      "Está assumindo a gestão ou abriu seu próprio negócio e precisa de direcionamento",
  },
  {
    icon: "📈",
    title: "Querem Escalonar",
    description:
      "Já tem clientes mas quer aumentar resultados através de técnicas comprovadas",
  },
];

const areas = [
  {
    icon: "💰",
    title: "Vendas",
    description:
      "Técnicas de vendas aplicadas à saúde para converter mais pacientes e aumentar seu ticket médio.",
    skills: [
      "Qualificação de pacientes",
      "Precificação estratégica",
      "Fechamento e follow-up",
      "Objecões e argumentação",
    ],
    impact: "Aumente sua taxa de conversão em até 40%",
  },
  {
    icon: "📣",
    title: "Marketing & Branding",
    description:
      "Construa uma marca autoridade e conquiste pacientes através de estratégias de marketing digital.",
    skills: [
      "Posicionamento de marca",
      "Estratégias de marketing digital",
      "Gestão de reputação",
      "Content marketing",
    ],
    impact: "Multiplique sua visibilidade e autoridade",
  },
  {
    icon: "🤖",
    title: "IA & Desenvolvimento",
    description:
      "Utilize inteligência artificial e tecnologia para automatizar processos e escalar sua presença.",
    skills: [
      "Criação de sites e landing pages",
      "Automação de processos",
      "Análise de dados",
      "Ferramentas IA para clínicas",
    ],
    impact: "Escale sua operação sem aumentar equipe",
  },
];

const benefits = [
  {
    icon: "🎯",
    title: "Foco Prático",
    description:
      "Conteúdo direto ao ponto. Tudo o que você aprende pode ser aplicado imediatamente.",
  },
  {
    icon: "⚕️",
    title: "Para Saúde",
    description:
      "Material desenvolvido especificamente para o universo da saúde, com ética profissional.",
  },
  {
    icon: "🚀",
    title: "Atualizado com IA",
    description:
      "Aprenda as mais recentes ferramentas de inteligência artificial para seus resultados.",
  },
  {
    icon: "🤝",
    title: "Comunidade Exclusiva",
    description:
      "Acesso a uma rede de profissionais para troca de experiências e networking.",
  },
];

const stats = [
  { number: "500+", label: "Profissionais Treinados" },
  { number: "95%", label: "Taxa de Satisfação" },
  { number: "3x", label: "Média de Crescimento" },
];

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:text-bg-primary focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>

      <header className="fixed top-0 left-0 right-0 h-20 bg-bg-primary/95 backdrop-blur-xl border-b border-border z-50">
        <div className="max-w-[1200px] mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="font-display text-2xl tracking-wider">
            Gestão<span className="text-accent font-light">Saúde</span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary uppercase tracking-wider relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-accent after:transition-all hover:after:w-full hover:text-text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#cta-final"
            className="hidden md:inline-flex bg-accent text-bg-primary px-6 py-3 text-xs uppercase tracking-widest font-medium hover:bg-accent-hover transition-all"
          >
            Inscrever-se
          </Link>
        </div>
      </header>

      <main id="main-content" className="pt-20">
        <section className="min-h-screen relative overflow-hidden bg-bg-primary">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(242,147,31,0.08),transparent_50%),radial-gradient(ellipse_60%_40%_at_100%_100%,rgba(242,147,31,0.05),transparent_50%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-[150px] bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />

          <div className="max-w-[1200px] mx-auto px-6 py-20 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-[640px]">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-bg-secondary border border-border rounded-md text-xs font-medium uppercase tracking-widest text-text-secondary mb-10">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                Programa Exclusivo para Profissionais de Saúde
              </div>

              <h1 className="font-display text-5xl lg:text-7xl font-normal mb-6 leading-tight animate-fade-in-up">
                Domine a Gestão da{" "}
                <span className="text-accent italic font-light">Sua Clínica</span>
              </h1>

              <p className="text-lg mb-8 font-light leading-relaxed animate-fade-in-up animation-delay-100">
                Aprenda a vender melhor, posicionar sua marca e usar IA para
                escalar sua visibilidade. Tudo em um programa feito para
                profissionais de saúde como você.
              </p>

              <div className="flex gap-4 mb-12 animate-fade-in-up animation-delay-200">
                <Link
                  href="#cta-final"
                  className="bg-accent text-bg-primary px-10 py-4 text-sm uppercase tracking-widest font-medium hover:bg-accent-hover transition-all inline-flex items-center justify-center"
                >
                  Começar Agora
                </Link>
              </div>

              <div className="w-[60px] h-[1px] bg-border my-6" />

              <div className="flex gap-12 animate-fade-in-up animation-delay-300">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="font-display text-4xl block">{stat.number}</span>
                    <span className="text-xs text-text-muted uppercase tracking-wider mt-2 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex justify-center items-center">
              <div className="relative max-w-[400px] w-full">
                <div className="aspect-[3/4] bg-gradient-to-br from-bg-secondary to-bg-tertiary rounded-xl flex items-center justify-center text-7xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[60%] bg-gradient-to-b from-[rgba(242,147,31,0.1)] to-transparent" />
                  🏥
                </div>
                <div className="absolute -top-5 -right-5 w-24 h-24 border border-accent/30 rounded-full">
                  <div className="absolute top-3 right-3 w-14 h-14 border border-accent/30 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="publico-alvo" className="py-24 bg-bg-primary relative">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent block mb-2">
                Público-Alvo
              </span>
              <h2 className="font-display text-4xl lg:text-5xl">
                Para Quem é Este Programa?
              </h2>
              <p className="text-lg mt-4 max-w-[600px] mx-auto font-light">
                Especialmente desenvolvido para profissionais de saúde que estão
                iniciando sua jornada de gestão e empreendedorismo
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {targetAudience.map((item) => (
                <div
                  key={item.title}
                  className="group relative h-[280px] bg-bg-card rounded-xl border border-border p-8 text-center transition-all hover:border-accent/50 hover:-translate-y-1"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[1px] bg-accent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="text-4xl mb-6 opacity-80">{item.icon}</div>
                  <h3 className="font-display text-xl mb-2">{item.title}</h3>
                  <p className="text-sm text-text-muted font-light">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="areas" className="py-24 bg-bg-secondary relative" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 92%, 0 100%)', marginBottom: '-50px' }}>
          <div className="max-w-[1200px] mx-auto px-6 pb-[100px]">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent block mb-2">
                O Que Você Vai Aprender
              </span>
              <h2 className="font-display text-4xl lg:text-5xl">
                Três Pilares Fundamentais
              </h2>
              <p className="text-lg mt-4 max-w-[600px] mx-auto font-light">
                Domine as habilidades que vão transformar sua clínica e sua
                carreira
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {areas.map((area) => (
                <article
                  key={area.title}
                  className="group bg-bg-primary rounded-xl p-8 border border-border transition-all hover:border-accent/50 relative before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-accent before:scale-x-0 before:origin-left before:transition-transform hover:before:scale-x-100"
                >
                  <div className="text-2xl mb-6 opacity-90">{area.icon}</div>
                  <h3 className="font-display text-2xl mb-3">{area.title}</h3>
                  <p className="font-light leading-relaxed mb-6">{area.description}</p>
                  <ul className="mb-6 space-y-2.5 border-t border-border pt-4">
                    {area.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm font-light pl-6 relative before:absolute before:left-0 before:text-accent before:text-xs"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <div className="bg-bg-card p-4 rounded-lg text-center border border-border">
                    <span className="text-sm">
                      <strong className="text-accent">Impacto:</strong>{" "}
                      {area.impact}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="py-24 bg-bg-primary pt-[100px]">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent block mb-2">
                Por Que Escolher Este Programa?
              </span>
              <h2 className="font-display text-4xl lg:text-5xl">
                Diferenciais que Fazem a Diferença
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="p-8 text-center bg-bg-card rounded-xl border border-border transition-all hover:border-accent/50 hover:-translate-y-1"
                >
                  <div className="text-2xl mb-6 opacity-80">{benefit.icon}</div>
                  <h3 className="font-display text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-text-muted font-light leading-relaxed">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-bg-secondary border-y border-border">
          <div className="max-w-[1200px] mx-auto px-6 text-center">
            <div className="flex justify-center gap-16 flex-wrap">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span className="font-display text-7xl text-accent block">{stat.number}</span>
                  <span className="text-xs text-text-muted uppercase tracking-widest mt-2 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="cta-final" className="py-24 bg-bg-primary relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(242,147,31,0.05),transparent_70%)] pointer-events-none" />

          <div className="max-w-[600px] mx-auto px-6 text-center relative z-10">
            <h2 className="font-display text-4xl lg:text-5xl mb-4">
              Pronto para Transformar Sua Carreira?
            </h2>
            <p className="text-lg mb-8 font-light">
              Não espere mais para dominar a gestão da sua clínica. Comece hoje
              e tenha resultados mensuráveis.
            </p>
            <Link
              href="#"
              className="bg-accent text-bg-primary px-10 py-4 text-sm uppercase tracking-widest font-medium hover:bg-accent-hover transition-all inline-flex items-center justify-center"
            >
              Quero Me Inscrever Agora
            </Link>
            <p className="text-xs text-text-muted mt-6 uppercase tracking-widest">
              Oferta especial para as primeiras 50 inscrições
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-bg-primary border-t border-border py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <Link href="/" className="font-display text-2xl tracking-wider inline-block mb-4">
                Gestão<span className="text-accent font-light">Saúde</span>
              </Link>
              <p className="text-sm font-light max-w-[280px]">
                Transformando profissionais de saúde em gestores de sucesso.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] mb-4">
                Links Rápidos
              </h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-light hover:text-accent transition-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] mb-4">
                Contato
              </h4>
              <ul className="space-y-2">
                <li className="text-sm font-light">contato@gestaosaude.com.br</li>
                <li className="text-sm font-light">(11) 99999-9999</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center">
            <p className="text-xs uppercase tracking-widest text-text-muted">
              © 2026 GestãoSaúde. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      <Link
        href="#cta-final"
        className="md:hidden fixed bottom-6 right-6 bg-accent text-bg-primary px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-medium shadow-card z-40 hover:bg-accent-hover transition-all"
      >
        Inscrever-se
      </Link>
    </>
  );
}