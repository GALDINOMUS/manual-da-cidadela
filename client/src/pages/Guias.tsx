import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Heart, Users, Zap } from "lucide-react";

/**
 * Guias Page - Territórios Brincantes
 * Design: Pedagogia Lúdica Contemporânea
 */
export default function Guias() {
  const guias = [
    {
      numero: 11,
      nome: "Hospital",
      emoji: "🏥",
      cor: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      valores: ["Cuidado", "Empatia", "Cooperação", "Solidariedade"],
      elementos: ["Ambulância", "Recepção", "Consultório", "Enfermaria", "Socorro"],
      recursos: ["Caixas de papelão", "Tecidos", "Etiquetas", "Tintas", "Bonecos"],
      descricao: "Explore o universo da saúde e do cuidado através de brincadeiras simbólicas em um hospital de campanha.",
    },
    {
      numero: 9,
      nome: "Sorveteria",
      emoji: "🍦",
      cor: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
      valores: ["Alegria", "Generosidade", "Escolha", "Satisfação"],
      elementos: ["Balcão", "Máquina de sorvete", "Mesas", "Cadeiras", "Cardápio"],
      recursos: ["Papelão", "Papel colorido", "Cones de papel", "Tinta", "Algodão"],
      descricao: "Uma sorveteria mágica onde as crianças exploram escolhas, preferências e a alegria do compartilhamento.",
    },
    {
      numero: 4,
      nome: "Praça",
      emoji: "🎪",
      cor: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      valores: ["Liberdade", "Diversão", "Comunidade", "Movimento"],
      elementos: ["Escorregador", "Balanço", "Bancos", "Árvores", "Pista de dança"],
      recursos: ["Corda", "Pneus", "Garrafas", "Cones", "Fitas"],
      descricao: "Uma praça pública onde crianças exploram movimento, liberdade e convivência comunitária.",
    },
    {
      numero: 7,
      nome: "Mercado",
      emoji: "🛒",
      cor: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      valores: ["Troca", "Organização", "Responsabilidade", "Comunidade"],
      elementos: ["Balcão", "Prateleiras", "Caixa registradora", "Sacolas", "Produtos"],
      recursos: ["Caixas", "Garrafas", "Frutas plásticas", "Dinheiro de papel", "Etiquetas"],
      descricao: "Um mercado vibrante onde as crianças exploram papéis sociais, trocas e organização comunitária.",
    },
    {
      numero: 5,
      nome: "Biblioteca",
      emoji: "📚",
      cor: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-50",
      valores: ["Conhecimento", "Imaginação", "Silêncio", "Descoberta"],
      elementos: ["Prateleiras", "Mesas de leitura", "Almofadas", "Acervo", "Cartão de biblioteca"],
      recursos: ["Caixas", "Papel", "Livros velhos", "Almofadas", "Marcadores"],
      descricao: "Uma biblioteca mágica que convida à leitura, imaginação e exploração de histórias.",
    },
    {
      numero: 6,
      nome: "Restaurante",
      emoji: "🍽️",
      cor: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      valores: ["Acolhimento", "Sabor", "Convivência", "Cuidado"],
      elementos: ["Mesas", "Cadeiras", "Balcão", "Cozinha", "Garçom"],
      recursos: ["Caixas", "Tecidos", "Pratos", "Talheres", "Cardápios"],
      descricao: "Um restaurante aconchegante onde as crianças exploram papéis, convivência e o prazer da alimentação compartilhada.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-green-600 to-green-500 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Territórios Brincantes
          </h1>
          <p className="text-xl text-green-50 max-w-2xl">
            Explore as guias pedagógicas que transformam espaços sociais em ambientes de aprendizagem significativa.
          </p>
        </div>
      </section>

      {/* Imagem Ilustrativa */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663384254400/n7juMH9pg89g665idCUnYJ/territories-collage-6mxfiQvb5bebAMHAutHbaw.webp"
            alt="Territórios Brincantes"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Guias Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guias.map((guia) => (
              <div
                key={guia.numero}
                className={`${guia.bgColor} border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow`}
              >
                {/* Header da Guia */}
                <div className={`bg-gradient-to-r ${guia.cor} text-white p-6`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm font-semibold text-white/80">Guia {guia.numero}</p>
                      <h3 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>{guia.nome}</h3>
                    </div>
                    <span className="text-5xl">{guia.emoji}</span>
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed">{guia.descricao}</p>
                </div>

                {/* Conteúdo */}
                <div className="p-6 space-y-6">
                  {/* Valores */}
                  <div>
                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                      <Heart className="w-5 h-5 text-red-500" />
                      Valores
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {guia.valores.map((valor, idx) => (
                        <span
                          key={idx}
                          className="bg-white text-foreground text-xs font-semibold px-3 py-1 rounded-full border border-gray-300"
                        >
                          {valor}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Elementos */}
                  <div>
                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      Elementos Sociais
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {guia.elementos.slice(0, 3).map((elemento, idx) => (
                        <li key={idx}>• {elemento}</li>
                      ))}
                      {guia.elementos.length > 3 && (
                        <li className="text-xs italic">+ {guia.elementos.length - 3} mais...</li>
                      )}
                    </ul>
                  </div>

                  {/* Recursos */}
                  <div>
                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-500" />
                      Recursos Sugeridos
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {guia.recursos.slice(0, 3).map((recurso, idx) => (
                        <li key={idx}>• {recurso}</li>
                      ))}
                      {guia.recursos.length > 3 && (
                        <li className="text-xs italic">+ {guia.recursos.length - 3} mais...</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Pronto para Começar?
          </h2>
          <p className="text-xl text-orange-50 mb-8 max-w-2xl mx-auto">
            Escolha um território brincante e transforme a curiosidade das crianças em um projeto pedagógico significativo.
          </p>
          <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors">
            Conhecer a Metodologia Completa
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
