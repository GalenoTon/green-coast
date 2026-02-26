import SectionHeader from '@/components/SectionHeader';
import UtilityCard from '@/components/UtilityCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BookOpen, Search, Container, Link as LinkIcon, User, Lock, Package, Send } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const Resources = () => {
  const utilitiesRef = useIntersectionObserver({ threshold: 0.2 });
  const clientAreaRef = useIntersectionObserver({ threshold: 0.2 });
  const newsletterRef = useIntersectionObserver({ threshold: 0.2 });
  const downloadsRef = useIntersectionObserver({ threshold: 0.2 });

  const utilities = [
    {
      icon: BookOpen,
      title: 'Guia de Incoterms 2020',
      description: 'Tabela completa com definições e responsabilidades de cada termo internacional'
    },
    {
      icon: Search,
      title: 'Consulta NCM',
      description: 'Busca rápida de Nomenclatura Comum do Mercosul com alíquotas atualizadas'
    },
    {
      icon: Container,
      title: 'Dimensões de Contêineres',
      description: 'Tabela técnica com medidas, capacidades e especificações de todos os tipos'
    },
    {
      icon: LinkIcon,
      title: 'Siscomex e Portais Oficiais',
      description: 'Links diretos para Receita Federal, Ministérios e sistemas governamentais'
    },
    {
      icon: Package,
      title: 'Calculadora de Impostos',
      description: 'Ferramenta para simulação de tributos na importação e exportação'
    },
    {
      icon: User,
      title: 'Tabela de Países e Acordos',
      description: 'Lista de países com acordos comerciais e tratamentos preferenciais'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Recursos
            </h1>
            <p className="text-xl text-white/90">
              Ferramentas, guias e informações essenciais para suas operações 
              de comércio exterior ao alcance de um clique.
            </p>
          </div>
        </div>
      </section>

      {/* Utilities */}
      <section 
        ref={utilitiesRef.ref}
        className={`py-20 bg-background fade-in-section ${utilitiesRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <SectionHeader 
            subtitle="Ferramentas Úteis"
            title="Central de Recursos"
            description="Acesso rápido a informações e ferramentas que facilitam seu dia a dia no comércio exterior."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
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

      {/* Client Area */}
      <section 
        ref={clientAreaRef.ref}
        className={`py-20 bg-muted/30 fade-in-section ${clientAreaRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Client Portal */}
              <div className="glass rounded-xl p-8 animate-fade-in">
                <User className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-heading font-semibold text-foreground mb-3">
                  Área do Cliente
                </h3>
                <p className="text-muted-foreground mb-6">
                  Acesse seu painel personalizado para acompanhar processos, 
                  documentos e histórico de operações.
                </p>
                <Button className="w-full gradient-accent hover:shadow-glow">
                  <Lock className="mr-2 h-4 w-4" />
                  Fazer Login
                </Button>
              </div>

              {/* Tracking */}
              <div className="glass rounded-xl p-8 animate-fade-in" style={{ animationDelay: '150ms' }}>
                <Package className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-heading font-semibold text-foreground mb-3">
                  Rastreamento
                </h3>
                <p className="text-muted-foreground mb-6">
                  Acompanhe sua carga em tempo real com atualizações 
                  automáticas em cada etapa do processo.
                </p>
                <Button className="w-full" variant="outline">
                  <Search className="mr-2 h-4 w-4" />
                  Rastrear Carga
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section 
        ref={newsletterRef.ref}
        className={`py-20 bg-background fade-in-section ${newsletterRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="glass rounded-xl p-8 md:p-12 animate-fade-in">
              <Send className="h-12 w-12 text-primary mx-auto mb-6" />
              
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Newsletter TradeFlow
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8">
                Receba atualizações sobre legislação, tendências de mercado e 
                dicas exclusivas diretamente no seu e-mail.
              </p>

              <form className="flex flex-col sm:flex-row gap-3">
                <Input 
                  type="email" 
                  placeholder="Seu melhor e-mail"
                  className="flex-1"
                />
                <Button 
                  type="submit" 
                  className="gradient-accent hover:shadow-glow"
                  size="lg"
                >
                  Inscrever-se
                </Button>
              </form>

              <p className="text-xs text-muted-foreground mt-4">
                Enviamos apenas conteúdo relevante. Você pode cancelar a qualquer momento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section 
        ref={downloadsRef.ref}
        className={`py-20 bg-muted/30 fade-in-section ${downloadsRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <SectionHeader 
            subtitle="Materiais Gratuitos"
            title="Downloads"
            description="E-books, guias e planilhas para facilitar suas operações."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
            <div className="glass rounded-lg p-6 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Guia de Importação
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Manual completo para iniciantes
              </p>
              <Button variant="outline" size="sm">
                Download PDF
              </Button>
            </div>

            <div className="glass rounded-lg p-6 text-center animate-fade-in" style={{ animationDelay: '150ms' }}>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Checklist de Exportação
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Documentos e processos essenciais
              </p>
              <Button variant="outline" size="sm">
                Download PDF
              </Button>
            </div>

            <div className="glass rounded-lg p-6 text-center animate-fade-in" style={{ animationDelay: '300ms' }}>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Planilha de Custos
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Calculadora de custos de importação
              </p>
              <Button variant="outline" size="sm">
                Download Excel
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
