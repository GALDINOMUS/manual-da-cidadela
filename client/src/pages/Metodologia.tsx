import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, Ear, BookOpen, Hammer } from "lucide-react";

/**
 * Metodologia Page - Explicação das 3 etapas
 * Design: Pedagogia Lúdica Contemporânea
 */
export default function Metodologia() {
  const steps = [
    {
      number: 1,
      title: "Escuta das Concepções Prévias",
      icon: <Ear className="w-12 h-12" />,
      description: "O ponto de partida é sempre a fala, curiosidade ou experiência relatada pela criança. Essas falas funcionam como gatilhos pedagógicos que indicam temas a serem explorados coletivamente.",
      examples: [
        '"Eu fui no hospital."',
        '"Eu gosto de sorvete."',
        '"Eu fui no parque."',
        '"Meu pai trabalha no mercado."',
      ],
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-300",
    },
    {
      number: 2,
      title: "Consulta à Guia do Território",
      icon: <BookOpen className="w-12 h-12" />,
      description: "Cada tema identificado corresponde a uma Guia da Cidadela numerada no manual. O educador consulta a guia específica para encontrar orientações estruturadas.",
      examples: [
        "Guia 11 – Hospital",
        "Guia 09 – Sorveteria",
        "Guia 04 – Praça",
        "Guia 07 – Mercado",
      ],
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-300",
    },
    {
      number: 3,
      title: "Desenvolvimento do Projeto",
      icon: <Hammer className="w-12 h-12" />,
      description: "A partir da guia consultada, o educador estrutura o projeto pedagógico com orientações práticas, recursos, construção de objetos e exploração de espaços.",
      examples: [
        "Princípios e valores a explorar",
        "Elementos sociais do ambiente",
        "Recursos e materiais possíveis",
        "Guia de montagem e passeios",
      ],
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-300",
    },
  ];

  const guideStructure = [
    {
      title: "Identificação da Guia",
      description: "Exemplo: Guia 11 – Hospital",
    },
    {
      title: "Princípios e Valores",
      description: "Cuidado, empatia, cooperação, solidariedade, inclusão",
    },
    {
      title: "Elementos Sociais",
      description: "Ambulância, recepção, consultório, enfermaria, socorro",
    },
    {
      title: "Recursos Possíveis",
      description: "Caixas de papelão, tecidos, etiquetas, tintas, bonecos",
    },
    {
      title: "Guia de Montagem",
      description: "Orientações para construção de objetos com materiais simples",
    },
    {
      title: "Exploração no Passeio",
      description: "Sugestões de visitas pedagógicas e pontos de observação",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-orange-600 to-orange-500 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Metodologia
          </h1>
          <p className="text-xl text-orange-50 max-w-2xl">
            Conheça as três etapas estruturadas que transformam as concepções prévias das crianças em projetos pedagógicos significativos.
          </p>
        </div>
      </section>

      {/* Três Etapas */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {steps.map((step) => (
              <div key={step.number} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {step.number % 2 === 0 && (
                  <div className="order-2 lg:order-1">
                    <div className={`bg-gradient-to-br ${step.color} p-12 rounded-2xl text-white flex items-center justify-center h-80`}>
                      {step.icon}
                    </div>
                  </div>
                )}

                <div className={`${step.number % 2 === 0 ? "order-1 lg:order-2" : ""}`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className={`bg-gradient-to-br ${step.color} text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold`} style={{ fontFamily: 'Playfair Display, serif' }}>
                        {step.number}
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {step.title}
                      </h2>
                    </div>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>

                    <div className={`${step.bgColor} border-2 ${step.borderColor} p-6 rounded-xl`}>
                      <h4 className="font-bold text-foreground mb-4">Exemplos:</h4>
                      <ul className="space-y-2">
                        {step.examples.map((example, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-foreground">{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {step.number % 2 === 1 && (
                  <div>
                    <div className={`bg-gradient-to-br ${step.color} p-12 rounded-2xl text-white flex items-center justify-center h-80`}>
                      {step.icon}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estrutura das Guias */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-yellow-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Estrutura de Cada Guia
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada guia do Manual da Cidadela segue uma estrutura padronizada para facilitar o planejamento e execução dos projetos pedagógicos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guideStructure.map((item, index) => (
              <div
                key={index}
                className="bg-white border-2 border-yellow-300 p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-400 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ampliação do Ambiente */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ampliação do Ambiente Educativo
          </h2>

          <div className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-300 p-8 rounded-2xl">
            <p className="text-lg text-foreground mb-8 leading-relaxed">
              No Manual da Cidadela, o ambiente pedagógico não se limita à sala de aula. O projeto pode envolver diferentes espaços da instituição, que são reorganizados para compor os cenários pedagógicos dos projetos.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg border-l-4 border-blue-600">
                <h4 className="font-bold text-foreground mb-4">Espaços Disponíveis</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>✓ Salas de aula</li>
                  <li>✓ Pátios</li>
                  <li>✓ Corredores</li>
                  <li>✓ Refeitório</li>
                  <li>✓ Áreas externas</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border-l-4 border-green-600">
                <h4 className="font-bold text-foreground mb-4">Exemplos de Transformação</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>🎪 Pátio → Praça</li>
                  <li>🍽️ Refeitório → Restaurante ou Mercado</li>
                  <li>🎭 Sala multiuso → Teatro</li>
                  <li>🚑 Corredor → Hospital ou Estação de Transporte</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
