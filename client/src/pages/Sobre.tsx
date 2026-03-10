import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, Award, BookMarked, Lightbulb } from "lucide-react";

/**
 * Sobre Page - Informações sobre o Manual da Cidadela
 * Design: Pedagogia Lúdica Contemporânea
 */
export default function Sobre() {
  const contribuicoes = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      titulo: "Fortalecimento do Protagonismo Infantil",
      descricao: "As crianças são os agentes principais de sua aprendizagem, com suas vozes e experiências guiando os projetos.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      titulo: "Promoção de Aprendizagem Significativa",
      descricao: "Conexão entre interesses infantis e investigações pedagógicas que conectam a escola com a vida social.",
    },
    {
      icon: <BookMarked className="w-8 h-8" />,
      titulo: "Aproximação entre Escola e Sociedade",
      descricao: "Exploração de espaços sociais reais dentro do ambiente educativo, ampliando as possibilidades de aprendizagem.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      titulo: "Ampliação de Práticas Baseadas em Projetos",
      descricao: "Método estruturado que facilita o planejamento e execução de projetos pedagógicos significativos.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Sobre o Manual da Cidadela
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl">
            Uma proposta pedagógica inovadora que transforma as concepções prévias das crianças em projetos educativos significativos.
          </p>
        </div>
      </section>

      {/* Conceito Central */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                O Conceito da Cidadela
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                O conceito central do Manual da Cidadela parte da metáfora da cidadela, compreendida etimologicamente como uma pequena cidade. No contexto pedagógico, essa metáfora representa a ideia de que o ambiente educativo — incluindo salas, pátios, refeitórios e espaços externos — pode funcionar como uma pequena sociedade em construção.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Assim, diferentes espaços sociais podem ser recriados ou investigados pedagogicamente dentro da instituição educativa, permitindo que as crianças explorem papéis sociais, relações humanas, objetos e tecnologias, além de valores de convivência.
              </p>
            </div>
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663384254400/n7juMH9pg89g665idCUnYJ/hero-cidadela-ep5HcQFGPwhMngiMm6FSuE.webp"
                alt="Conceito da Cidadela"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Origem da Proposta */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
            Origem da Proposta
          </h2>

          <div className="max-w-3xl mx-auto bg-white border-2 border-orange-300 p-8 rounded-2xl">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A proposta do Manual da Cidadela surge a partir da experiência pedagógica de um projeto desenvolvido em um Centro de Educação Infantil, no qual foi construída uma representação de hospital de campanha dentro do ambiente escolar.
            </p>

            <div className="bg-orange-50 border-l-4 border-orange-600 p-6 mb-6 rounded">
              <h4 className="font-bold text-foreground mb-4">Atividades Desenvolvidas:</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Reorganização do espaço pedagógico para simular um hospital</li>
                <li>✓ Construção coletiva de objetos (maca, ambulância, equipamentos simbólicos)</li>
                <li>✓ Brincadeiras de papéis sociais</li>
                <li>✓ Discussão sobre cuidado e saúde</li>
              </ul>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Um exemplo de atividade desenvolvida foi a construção de uma ambulância vestível, feita com caixa de papelão e utilizada pelas crianças durante as brincadeiras simbólicas. A experiência evidenciou o potencial pedagógico da recriação de ambientes sociais no processo de aprendizagem infantil.
            </p>
          </div>
        </div>
      </section>

      {/* Contribuições Pedagógicas */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
            Contribuições Pedagógicas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {contribuicoes.map((contrib, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-300 p-8 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="text-blue-600 mb-4">{contrib.icon}</div>
                <h3 className="font-bold text-lg text-foreground mb-3">{contrib.titulo}</h3>
                <p className="text-muted-foreground leading-relaxed">{contrib.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educação Inclusiva */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663384254400/n7juMH9pg89g665idCUnYJ/inclusive-education-illustration-8sCNKj8WeECGXeUjT62oMW.webp"
                alt="Educação Inclusiva"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Educação Inclusiva e Anticapacitista
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                O Manual da Cidadela não se constitui como um recurso pedagógico exclusivamente voltado ao combate ao capacitismo. Contudo, os princípios e valores trabalhados nas diferentes guias que compõem o manual incorporam perspectivas inclusivas, promovendo reflexões e práticas que contribuem para a construção de uma cultura educacional sensível à diversidade humana.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Dessa forma, ainda que não tenha como objetivo central o enfrentamento do capacitismo, o manual favorece abordagens pedagógicas que valorizam a inclusão e reconhecem a pluralidade de corpos, habilidades e formas de participação na sociedade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
            Estrutura Metodológica
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  titulo: "Identificação",
                  descricao: "Escuta das concepções prévias das crianças",
                  numero: "1",
                },
                {
                  titulo: "Consulta",
                  descricao: "Busca na guia do território brincante",
                  numero: "2",
                },
                {
                  titulo: "Desenvolvimento",
                  descricao: "Execução do projeto pedagógico",
                  numero: "3",
                },
              ].map((etapa, idx) => (
                <div key={idx} className="bg-gradient-to-br from-orange-100 to-yellow-100 border-2 border-orange-300 p-6 rounded-xl text-center">
                  <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {etapa.numero}
                  </div>
                  <h4 className="font-bold text-lg text-foreground mb-2">{etapa.titulo}</h4>
                  <p className="text-muted-foreground text-sm">{etapa.descricao}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-muted-foreground text-lg leading-relaxed">
              O Manual da Cidadela propõe um método pedagógico organizado que transforma a instituição educativa em uma pequena sociedade em construção, ampliando as possibilidades de aprendizagem e promovendo experiências educativas mais participativas, inclusivas e contextualizadas.
            </p>
          </div>
        </div>
      </section>

      {/* Interdisciplinaridade */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Potencial de Interdisciplinaridade
          </h2>
          <p className="text-xl text-purple-50 max-w-2xl mx-auto leading-relaxed">
            O Manual da Cidadela possui grande potencial de interdisciplinaridade quando adotado por mais de um professor na mesma instituição de ensino, permitindo que diferentes áreas do conhecimento se integrem em torno de um mesmo projeto pedagógico.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
