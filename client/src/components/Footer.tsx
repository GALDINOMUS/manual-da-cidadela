/**
 * Footer Component - Rodapé do Manual da Cidadela
 * Design: Pedagogia Lúdica Contemporânea
 */
export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-orange-600 to-orange-500 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Sobre */}
          <div>
            <h3 className="font-playfair font-bold text-lg mb-4">Manual da Cidadela</h3>
            <p className="text-orange-50 text-sm leading-relaxed">
              Uma proposta pedagógica inovadora que transforma as concepções prévias das crianças em projetos educativos significativos.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="text-orange-50 hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="/metodologia" className="text-orange-50 hover:text-white transition-colors">
                  Metodologia
                </a>
              </li>
              <li>
                <a href="/guias" className="text-orange-50 hover:text-white transition-colors">
                  Guias
                </a>
              </li>
              <li>
                <a href="/sobre" className="text-orange-50 hover:text-white transition-colors">
                  Sobre
                </a>
              </li>
            </ul>
          </div>

          {/* Valores */}
          <div>
            <h4 className="font-bold mb-4">Nossos Valores</h4>
            <ul className="space-y-2 text-sm text-orange-50">
              <li>✓ Protagonismo Infantil</li>
              <li>✓ Aprendizagem por Investigação</li>
              <li>✓ Educação Inclusiva</li>
              <li>✓ Brincar Simbólico</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-orange-400 pt-8">
          <p className="text-center text-orange-50 text-sm">
            © 2026 Manual da Cidadela. Desenvolvido com dedicação à Educação Infantil.
          </p>
        </div>
      </div>
    </footer>
  );
}
