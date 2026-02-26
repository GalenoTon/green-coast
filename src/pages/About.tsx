import SectionHeader from '@/components/SectionHeader';
import { Target, Award, Users, Globe } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const About = () => {
  const missionRef = useIntersectionObserver({ threshold: 0.2 });
  const valuesRef = useIntersectionObserver({ threshold: 0.2 });
  const timelineRef = useIntersectionObserver({ threshold: 0.2 });

  const values = [
    {
      icon: Target,
      title: 'Transparência',
      description: 'Comunicação clara e ética em todas as relações com nossos clientes'
    },
    {
      icon: Award,
      title: 'Ética',
      description: 'Honestidade e responsabilidade em cada ação e decisão'
    },
    {
      icon: Users,
      title: 'Compromisso',
      description: 'Parceria duradoura baseada em confiança e resultados'
    },
    {
      icon: Globe,
      title: 'Agilidade',
      description: 'Respostas rápidas e eficientes para suas necessidades'
    }
  ];

  const timeline = [
    { year: 'Fundação', title: 'Green Coast', description: 'Início das atividades em Itajaí, SC' },
    { year: 'Crescimento', title: 'Expansão', description: 'Ampliação da carteira de clientes e serviços' },
    { year: 'Especialização', title: 'Expertise', description: 'Consolidação como referência em Comex' },
    { year: 'Atualidade', title: 'Inovação', description: 'Soluções modernas e personalizadas' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-primary text-black">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Sobre a Green Coast
            </h1>
            <p className="text-xl text-black/90">
              Simplificamos e otimizamos as operações de Comércio Exterior.
              Uma empresa de assessoria que visa identificar e apontar a melhor solução para o seu negócio.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section 
        ref={missionRef.ref}
        className={`py-20 bg-background fade-in-section ${missionRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <SectionHeader 
                subtitle="Nossa História"
                title="Quem Somos"
                description="A Green Coast Negócios Internacionais é uma empresa de assessoria em Comércio Exterior que visa identificar e apontar a melhor solução para o seu negócio."
              />
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Acreditamos no relacionamento e compromisso com nossos clientes. É por isso que buscamos sempre 
                a formação e a manutenção de uma parceria duradoura.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                <strong>Nossos valores:</strong> Transparência, ética, honestidade, responsabilidade, agilidade e comprometimento. 
                Estes princípios guiam cada decisão e ação em nossa jornada ao lado dos nossos clientes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 animate-slide-up">
              <div className="glass rounded-xl p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Clientes Ativos</div>
              </div>
              
              <div className="glass rounded-xl p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">15+</div>
                <div className="text-muted-foreground">Anos de Mercado</div>
              </div>
              
              <div className="glass rounded-xl p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Países Atendidos</div>
              </div>
              
              <div className="glass rounded-xl p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">Satisfação</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section 
        ref={valuesRef.ref}
        className={`py-20 bg-muted/30 fade-in-section ${valuesRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <SectionHeader 
            subtitle="Nossos Valores"
            title="O Que Nos Move"
            description="Princípios que guiam cada decisão e ação em nossa jornada."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {values.map((value, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-zoom-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <value.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      {/*
      <section 
        ref={timelineRef.ref}
        className={`py-20 bg-background fade-in-section ${timelineRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <SectionHeader 
            subtitle="Nossa Trajetória"
            title="Linha do Tempo"
            description="Evolução e conquistas ao longo dos anos."
            centered
          />

          <div className="max-w-4xl mx-auto mt-12">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20" />

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div 
                    key={index}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    } animate-fade-in`}
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <div className="glass rounded-lg p-4">
                        <h3 className="text-2xl font-heading font-bold text-primary mb-1">
                          {item.year}
                        </h3>
                        <h4 className="text-lg font-semibold text-foreground mb-1">
                          {item.title}
                        </h4>
                        <p className="text-muted-foreground text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-glow" />

                    <div className="w-5/12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      */}
    </div>
  );
};

export default About;
