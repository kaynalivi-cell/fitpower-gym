"use client"

import { useState, useEffect } from "react"
import { Menu, X, Dumbbell, Users, Trophy, Clock, Star, Phone, Mail, MapPin, ArrowRight, Zap, Award, Check } from "lucide-react"

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen">
      {/* NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Dumbbell className="h-7 w-7 text-black" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">FITPOWER</h1>
                <p className="text-[10px] text-primary tracking-widest">GYM & FITNESS</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-300 hover:text-primary transition">Início</a>
              <a href="#about" className="text-gray-300 hover:text-primary transition">Sobre</a>
              <a href="#services" className="text-gray-300 hover:text-primary transition">Serviços</a>
              <a href="#plans" className="text-gray-300 hover:text-primary transition">Planos</a>
              <a href="#contact" className="text-gray-300 hover:text-primary transition">Contato</a>
              <button className="bg-primary hover:bg-orange-600 text-black font-bold px-6 py-3 rounded-lg transition-all hover:scale-105">
                MATRICULE-SE
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 bg-secondary/50 backdrop-blur-lg rounded-lg p-4">
              <a href="#home" className="block text-white hover:text-primary transition">Início</a>
              <a href="#about" className="block text-white hover:text-primary transition">Sobre</a>
              <a href="#services" className="block text-white hover:text-primary transition">Serviços</a>
              <a href="#plans" className="block text-white hover:text-primary transition">Planos</a>
              <a href="#contact" className="block text-white hover:text-primary transition">Contato</a>
              <button className="w-full bg-primary text-black font-bold py-3 rounded-lg mt-2">
                MATRICULE-SE
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-secondary to-black">
          <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-[150px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2 mb-8 animate-pulse">
            <Award className="h-4 w-4 text-primary" />
            <span className="text-primary font-semibold text-sm">🏆 Academia #1 da Região</span>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none mb-6">
            TRANSFORME
            <br />
            SEU <span className="text-primary">CORPO</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12">
            Equipamentos de última geração, professores qualificados e ambiente motivador para você alcançar seus objetivos.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-primary hover:bg-orange-600 text-black font-bold px-10 py-5 rounded-lg text-lg transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-primary/50">
              <Zap className="h-5 w-5" />
              COMECE AGORA
            </button>
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-black font-bold px-10 py-5 rounded-lg text-lg transition-all hover:scale-105 flex items-center gap-2">
              <ArrowRight className="h-5 w-5" />
              AGENDAR VISITA
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
            {[
              { num: "5K+", label: "Alunos Ativos" },
              { num: "15+", label: "Anos" },
              { num: "50+", label: "Professores" },
              { num: "98%", label: "Satisfação" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-black text-primary mb-2">{stat.num}</div>
                <div className="text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-gradient-to-b from-black to-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-5 py-2 mb-4">
              <Star className="h-4 w-4 text-primary" />
              <span className="text-primary font-semibold text-sm">POR QUE NÓS?</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-4">
              NOSSA <span className="text-primary">EXCELÊNCIA</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Diferenciais que fazem a diferença na sua jornada
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Trophy,
                title: "Equipamentos Premium",
                desc: "Aparelhos importados das melhores marcas do mundo"
              },
              {
                icon: Users,
                title: "Time de Elite",
                desc: "Professores certificados e especializados"
              },
              {
                icon: Clock,
                title: "Horário Flexível",
                desc: "Aberto das 5h às 23h, 7 dias por semana"
              }
            ].map((item, i) => (
              <div key={i} className="bg-secondary/50 backdrop-blur-sm border border-gray-800 hover:border-primary/50 p-8 rounded-2xl transition-all hover:scale-105 group">
                <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-gradient-to-b from-secondary to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-5 py-2 mb-4">
              <Dumbbell className="h-4 w-4 text-primary" />
              <span className="text-primary font-semibold text-sm">MODALIDADES</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-4">
              NOSSOS <span className="text-primary">SERVIÇOS</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { emoji: "💪", title: "Musculação", desc: "Área completa para hipertrofia e força" },
              { emoji: "🏋️", title: "CrossFit", desc: "Alta intensidade para resultados extremos" },
              { emoji: "🚴", title: "Spinning", desc: "Bike indoor com muita energia" },
              { emoji: "🧘", title: "Yoga", desc: "Flexibilidade e equilíbrio" },
              { emoji: "🤸", title: "Funcional", desc: "Movimentos naturais do corpo" },
              { emoji: "🎯", title: "Personal", desc: "Treino 100% personalizado" }
            ].map((service, i) => (
              <div key={i} className="bg-secondary/50 backdrop-blur-sm border border-gray-800 hover:border-primary/50 p-6 rounded-xl transition-all hover:scale-105 group">
                <div className="text-5xl mb-4">{service.emoji}</div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.desc}</p>
                <button className="text-primary hover:text-orange-500 font-semibold flex items-center gap-1">
                  Saiba mais <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS SECTION */}
      <section id="plans" className="py-24 bg-gradient-to-b from-black to-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-5 py-2 mb-4">
              <Star className="h-4 w-4 text-primary" />
              <span className="text-primary font-semibold text-sm">PLANOS</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-4">
              ESCOLHA SEU <span className="text-primary">PLANO</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Básico */}
            <div className="bg-secondary/50 backdrop-blur-sm border border-gray-800 p-8 rounded-2xl hover:scale-105 transition-all">
              <h3 className="text-3xl font-bold text-white mb-2">Básico</h3>
              <div className="mb-6">
                <span className="text-5xl font-black text-white">R$ 89</span>
                <span className="text-gray-400">/mês</span>
              </div>
              <div className="space-y-3 mb-8">
                {['Musculação completa', 'Vestiários', 'Avaliação inicial', 'App de treinos'].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <Check className="h-5 w-5 text-green-500" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition">
                Escolher Plano
              </button>
            </div>

            {/* Premium */}
            <div className="bg-gradient-to-b from-primary/10 to-secondary/50 backdrop-blur-sm border-2 border-primary p-8 rounded-2xl hover:scale-105 transition-all relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black px-4 py-1 rounded-full text-sm font-bold">
                MAIS POPULAR
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Premium</h3>
              <div className="mb-6">
                <span className="text-5xl font-black text-primary">R$ 149</span>
                <span className="text-gray-400">/mês</span>
              </div>
              <div className="space-y-3 mb-8">
                {['Tudo do Básico', 'Aulas coletivas', 'CrossFit', 'Nutricionista online', 'Avaliações mensais'].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full bg-primary hover:bg-orange-600 text-black font-bold py-3 rounded-lg transition">
                Escolher Plano
              </button>
            </div>

            {/* Elite */}
            <div className="bg-secondary/50 backdrop-blur-sm border border-gray-800 p-8 rounded-2xl hover:scale-105 transition-all">
              <h3 className="text-3xl font-bold text-white mb-2">Elite</h3>
              <div className="mb-6">
                <span className="text-5xl font-black text-white">R$ 249</span>
                <span className="text-gray-400">/mês</span>
              </div>
              <div className="space-y-3 mb-8">
                {['Tudo do Premium', 'Personal 2x/sem', 'Nutricionista presencial', 'Acesso 24/7', 'Kit premium', 'Estacionamento VIP'].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <Check className="h-5 w-5 text-yellow-500" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition">
                Escolher Plano
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-gradient-to-b from-secondary to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-5 py-2 mb-4">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-primary font-semibold text-sm">CONTATO</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-4">
              VENHA NOS <span className="text-primary">CONHECER</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: MapPin, title: "Endereço", info: ["Av. Principal, 1500", "Centro - São Paulo, SP"] },
              { icon: Phone, title: "Telefone", info: ["(11) 98765-4321", "(11) 3456-7890"] },
              { icon: Mail, title: "Email", info: ["contato@fitpower.com.br", "vendas@fitpower.com.br"] }
            ].map((contact, i) => (
              <div key={i} className="bg-secondary/50 backdrop-blur-sm border border-gray-800 p-8 rounded-xl text-center hover:border-primary/50 transition">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <contact.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{contact.title}</h3>
                {contact.info.map((line, j) => (
                  <p key={j} className="text-gray-400">{line}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="bg-primary hover:bg-orange-600 text-black font-bold px-12 py-5 rounded-lg text-lg transition-all hover:scale-105 shadow-lg shadow-primary/50">
              AGENDAR VISITA GRATUITA
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Dumbbell className="h-6 w-6 text-black" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">FITPOWER</h3>
                <p className="text-[10px] text-primary">GYM & FITNESS</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm">
              © 2025 FitPower Gym. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
