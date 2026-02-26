import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-port.jpg';
import bghero from '@/assets/bghero.png';
import ondas from '@/assets/ondas.png';
import { useState, useRef, useEffect } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0.5, y: 0.5 });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = sectionRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Calcula quanto a seção foi scrollada
      const scrolled = window.scrollY - sectionTop + viewportHeight;
      const totalScroll = sectionHeight + viewportHeight;
      
      const progress = Math.max(0, Math.min(1, scrolled / totalScroll));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const offsetX = (mousePosition.x - 0.5) * 40;
  const offsetY = (mousePosition.y - 0.5) * 40;
  
  // Move para esquerda conforme scroll (até -200px)
  const scrollOffsetX = -scrollProgress * 200;

  return (
    <section 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background - Subtle */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-gray-50" />
        <div
          className="absolute inset-0 bg-contain bg-no-repeat transition-transform duration-100 ease-out"
          style={{ 
            backgroundImage: `url(${bghero})`,
            transform: `translate(${offsetX + scrollOffsetX}px, ${offsetY}px)`,
            backgroundSize: '40%',
            backgroundPosition: 'right center'
          }}
        />
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-5 blur-3xl rounded-full"
          style={{ background: 'var(--primary-gradient)' }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 max-w-8xl">
        <div className="space-y-8 text-left">
          {/* Heading */}
          <div className="space-y-4">
            <p className="text-sm font-semibold tracking-widest uppercase text-gray-500">
              Green Coast
            </p>

            <h1 className="text-5xl md:text-7xl font-light text-gray-900 leading-tight">
              Conectando Seu
              <span className="block font-semibold text-primary">
                Negócio ao Mundo
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-2xl font-light leading-relaxed">
              Simplificando e otimizando
              as operações de Comércio Exterior.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-start items-center pt-4">
            <Button
              size="lg"
              className="gradient-primary text-primary-foreground font-medium px-8 py-6 rounded-full text-base transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              size="lg"
              className="border-2 border-gray-300 text-gray-900 hover:border-gray-900 font-medium px-8 py-6 rounded-full text-base transition-all duration-300 bg-white"
            >
              Saiba Mais
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;