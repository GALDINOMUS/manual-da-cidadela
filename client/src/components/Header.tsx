import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

/**
 * Header Component - Navigation principal do Manual da Cidadela
 * Design: Pedagogia Lúdica Contemporânea
 * Cores: Terracota (#D97706), Verde Floresta (#065F46), Azul Céu (#0369A1)
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-lg text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Manual da Cidadela
                </h1>
                <p className="text-xs text-muted-foreground">Educação Infantil</p>
              </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary font-medium transition-colors">
              Início
            </Link>
            <Link href="/metodologia" className="text-foreground hover:text-primary font-medium transition-colors">
              Metodologia
            </Link>
            <Link href="/guias" className="text-foreground hover:text-primary font-medium transition-colors">
              Guias
            </Link>
            <Link href="/sobre" className="text-foreground hover:text-primary font-medium transition-colors">
              Sobre
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
              <Link
                href="/"
                className="text-foreground hover:text-primary font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Início
              </Link>
            <Link
              href="/metodologia"
              className="text-foreground hover:text-primary font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Metodologia
            </Link>
            <Link
              href="/guias"
              className="text-foreground hover:text-primary font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Guias
            </Link>
            <Link
              href="/sobre"
              className="text-foreground hover:text-primary font-medium transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Sobre
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
