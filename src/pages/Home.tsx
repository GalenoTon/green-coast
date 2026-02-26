import Hero from '@/components/Hero';
import SectionHeader from '@/components/SectionHeader';
import FeatureCard from '@/components/FeatureCard';
import UtilityCard from '@/components/UtilityCard';
import Aboutcomp from '@/components/about/AboutComp';
import ServicesComp from '@/components/about/ServicesComp';
import PortfolioComp from '@/components/about/PortfolioComp';
import ContactComp from '@/components/about/ContactComp';
import bgMundi from '@/assets/bgmundi.png'
import {
  TrendingUp,
  FileCheck,
  Shield,
  Scale,
  BookOpen,
  Container,
  Link as LinkIcon,
  Search,
  ClipboardCheck,
  ArrowRight,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const Home = () => {
  const utilitiesRef = useIntersectionObserver({ threshold: 0.2 });
  const differentialsRef = useIntersectionObserver({ threshold: 0.2 });
  const stepsRef = useIntersectionObserver({ threshold: 0.2 });
  const ctaRef = useIntersectionObserver({ threshold: 0.2 });

  const utilities = [
    {
      icon: BookOpen,
      title: 'Incoterms',
      description: 'Guia completo de termos internacionais de comércio'
    },
    {
      icon: Search,
      title: 'Consulta NCM',
      description: 'Busca rápida de Nomenclatura Comum do Mercosul'
    },
    {
      icon: Container,
      title: 'Dimensões de Contêiner',
      description: 'Tabela com medidas e capacidades'
    },
    {
      icon: LinkIcon,
      title: 'Links Úteis',
      description: 'Recursos oficiais e ferramentas essenciais'
    }
  ];

  const differentials = [
    {
      icon: TrendingUp,
      title: 'Estudo de Viabilidade Econômica',
      description: 'Quanto vai custar, em quanto tempo deve chegar, o que a lei permite e quais taxas precisam ser pagas.'
    },
    {
      icon: FileCheck,
      title: 'Resolução de Operações e Trâmites',
      description: 'Todas as operações e trâmites burocráticos, desde o despacho aduaneiro, frete, seguro, armazenagem e questões fiscais, tributárias, de habilitação e de legislação.'
    },
    {
      icon: Scale,
      title: 'Planejamento Tributário e Financeiro',
      description: 'Redução de custo na importação através de incentivos fiscais de ICMS concedidos pelos Estados.'
    },
    // {
    //   icon: Shield,
    //   title: 'Transparência e Compromisso',
    //   description: 'Transparência, ética, honestidade, responsabilidade, agilidade e comprometimento. Estes são os nossos valores.'
    // }
  ];

  const steps = [
    { number: '01', title: 'Diagnóstico', description: 'Análise completa da sua operação atual' },
    { number: '02', title: 'Planejamento', description: 'Elaboração de estratégia personalizada' },
    { number: '03', title: 'Execução', description: 'Implementação e gestão ativa' },
    { number: '04', title: 'Acompanhamento', description: 'Monitoramento contínuo e otimização' }
  ];

  return (
    <div className="min-h-screen">
      <Hero />

      {/* Utilities Bar */}
      <section
        ref={utilitiesRef.ref}
        className={`py-8 bg-muted/30 fade-in-section ${utilitiesRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {utilities.map((utility, index) => (
              <UtilityCard
                key={index}
                icon={utility.icon}
                title={utility.title}
                description={utility.description}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>

      <section
      className={`py-28`}
      >
        <Aboutcomp />
      </section>

      {/* Differentials */}
      <section
  ref={differentialsRef.ref}
  className={`relative py-28 bg-background fade-in-section ${differentialsRef.isVisible ? 'is-visible' : ''} bg-fixed`}
  style={{
    backgroundImage: `url(${bgMundi})`,
    backgroundSize: 'cover',
    backgroundPosition: 'right center',
    backgroundRepeat: 'no-repeat'
  }}
>
  {/* overlay para melhorar a leitura do texto */}
  <div aria-hidden className="pointer-events-none absolute inset-0 bg-white/75 dark:bg-black/55" />

  <div className="relative container mx-auto px-4">
    <SectionHeader
      subtitle="Nossos Diferenciais"
      title="Por Que Escolher a Green Coast?"
      description="Acreditamos no relacionamento e compromisso com nossos clientes. É por isso que buscamos sempre a formação e a manutenção de uma parceria duradoura."
      centered
    />

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
      {differentials.map((item, index) => (
        <FeatureCard
          key={index}
          icon={item.icon}
          title={item.title}
          description={item.description}
          delay={index * 100}
        />
      ))}
    </div>
  </div>
</section>



      <section

      >
        <ServicesComp />
      </section>

      <section

      >
        <PortfolioComp />
      </section>

      <section

      >
        <ContactComp />
      </section>


      {/* How We Work */}
      {/* <section 
        ref={stepsRef.ref}
        className={`py-20 bg-muted/30 fade-in-section ${stepsRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <SectionHeader 
            subtitle="Metodologia"
            title="Como Trabalhamos"
            description="Processo estruturado e transparente, do diagnóstico inicial até a entrega de resultados."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="relative p-6 rounded-xl border border-border bg-card animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="text-6xl font-heading font-bold text-primary/20 mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
                
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center z-10">
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section
        ref={ctaRef.ref}
        className={`py-20 bg-foreground text-background fade-in-section ${ctaRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Users className="h-16 w-16 text-primary mx-auto mb-6" />

            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Pronto Para Expandir Seu Negócio?
            </h2>

            <p className="text-xl text-background/80 mb-8">
              Entre em contato conosco e descubra como podemos ajudar sua empresa
              a alcançar novos mercados internacionais.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gradient-primary hover:shadow-glow transition-all text-lg px-8"
              >
                Solicitar Orçamento
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 text-lg px-8"
              >
                Agendar Consulta
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
