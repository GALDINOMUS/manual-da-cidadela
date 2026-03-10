import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, BookOpen, Users, Lightbulb, Heart } from "lucide-react";

/**
 * Home Page - Manual da Cidadela
 * Design: Pedagogia Lúdica Contemporânea
 * Cores: Terracota (#D97706), Verde Floresta (#065F46), Azul Céu (#0369A1), Amarelo Ouro (#FBBF24)
 */
export default function Home() {
  const territories = [
    { name: "Hospital", icon: "🏥", color: "bg-orange-100", borderColor: "border-orange-300" },
    { name: "Mercado", icon: "🛒", color: "bg-green-100", borderColor: "border-green-300" },
    { name: "Praça", icon: "🎪", color: "bg-blue-100", borderColor: "border-blue-300" },
    { name: "Biblioteca", icon: "📚", color: "bg-yellow-100", borderColor: "border-yellow-300" },
    { name: "Sorveteria", icon: "🍦", color: "bg-pink-100", borderColor: "border-pink-300" },
    { name: "Restaurante", icon: "🍽️", color: "bg-purple-100", borderColor: "border-purple-300" },
  ];

  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Protagonismo Infantil",
      description: "As crianças são os agentes principais da sua própria aprendizagem, com suas vozes e experiências guiando os projetos.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Aprendizagem por Investigação",
      description: "Transformar curiosidades em investigações pedagógicas que conectam a escola com a vida social das crianças.",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Educação Inclusiva",
      description: "Práticas que valorizam a diversidade de corpos, habilidades e formas de participação na sociedade.",
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Brincar Simbólico",
      description: "O brincar como ferramenta fundamental para exploração de papéis sociais e construção de significados.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />

      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Conteúdo */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Manual da <span className="text-orange-600">Cidadela</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Transforme as concepções prévias das crianças em projetos pedagógicos significativos. Uma proposta inovadora para a Educação Infantil que valoriza o protagonismo infantil, a investigação e a inclusão.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/metodologia" className="inline-flex items-center justify-center gap-2 bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors">
                  Conhecer a Metodologia
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/guias" className="inline-flex items-center justify-center gap-2 border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
                  Explorar Guias
                </Link>
              </div>
            </div>

            {/* Imagem Hero */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663384254400/n7juMH9pg89g665idCUnYJ/hero-cidadela-ep5HcQFGPwhMngiMm6FSuE.webp"
                alt="Cidadela Pedagógica"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valores Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Nossos Valores
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              O Manual da Cidadela é fundamentado em princípios pedagógicos que colocam a criança no centro do processo de aprendizagem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-xl border border-orange-200 hover:shadow-lg transition-shadow"
              >
                <div className="text-orange-600 mb-4">{value.icon}</div>
                <h3 className="font-bold text-lg text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Territórios Brincantes Preview */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Territórios Brincantes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore diferentes espaços sociais que podem ser transformados em projetos pedagógicos dentro da sua instituição.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {territories.map((territory, index) => (
              <div
                key={index}
                className={`${territory.color} border-2 ${territory.borderColor} p-6 rounded-xl text-center hover:shadow-md transition-shadow`}
              >
                <div className="text-4xl mb-2">{territory.icon}</div>
                <p className="font-semibold text-foreground">{territory.name}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/guias" className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
              Ver Todas as Guias
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Pronto para Transformar sua Prática Pedagógica?
          </h2>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            O Manual da Cidadela oferece um instrumento prático para auxiliar educadores na construção de projetos significativos na Educação Infantil.
          </p>
          <Link href="/sobre" className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Saiba Mais Sobre a Proposta
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
