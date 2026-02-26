import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import { 
  Plane, 
  Ship, 
  Truck, 
  FileText, 
  Shield, 
  DollarSign,
  Package,
  ClipboardCheck,
  Globe,
  Award,
  BarChart,
  Warehouse
} from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const Services = () => {
  const servicesRef = useIntersectionObserver({ threshold: 0.2 });
  const processRef = useIntersectionObserver({ threshold: 0.2 });

  const services = [
    {
      icon: FileText,
      title: 'Desembaraço Aduaneiro',
      features: [
        'Importação Por Conta e Ordem',
        'Importação por Encomenda',
        'Liberação pela Alfândega com agilidade',
        'Conhecimento em Legislação Aduaneira'
      ]
    },
    {
      icon: Plane,
      title: 'Importação',
      features: [
        'Parceria para redução de custos',
        'Incentivos fiscais estaduais',
        'Diminuição do fluxo de caixa',
        'Aumento de lucros'
      ]
    },
    {
      icon: Ship,
      title: 'Exportação',
      features: [
        'Melhores opções de envio ao exterior',
        'Análise e planejamento completo',
        'Emissão de documentos',
        'Coordenação de todas as etapas'
      ]
    },
    {
      icon: Warehouse,
      title: 'Armazenagem',
      features: [
        'Parcerias com armazéns seguros',
        'Tecnologia de informação',
        'Total controle da mercadoria',
        'Segurança garantida'
      ]
    },
    {
      icon: Globe,
      title: 'Assessoria e Consultoria',
      features: [
        'Análise de tendências de mercado',
        'Identificação de oportunidades',
        'Desenvolvimento de parcerias',
        'Conexão com fornecedores no exterior'
      ]
    },
    {
      icon: DollarSign,
      title: 'Serviços Financeiros',
      features: [
        'Assessoria em fechamento de câmbio',
        'Parcerias com bancos autorizados',
        'Corretoras de câmbio',
        'Completa orientação financeira'
      ]
    },
    {
      icon: Award,
      title: 'Certificação de Produtos',
      features: [
        'Certificação junto ao INMETRO',
        'Certificação ANVISA',
        'Certificação ANATEL',
        'Conformidade com legislação internacional'
      ]
    },
    {
      icon: Truck,
      title: 'Transporte Rodoviário',
      features: [
        'Integração da cadeia logística',
        'Excelente custo-benefício',
        'Máxima qualidade e segurança',
        'Profissionais especializados'
      ]
    },
    {
      icon: BarChart,
      title: 'Prospecção de Produtos',
      features: [
        'Busca de fornecedores adequados',
        'Troca de informações constantes',
        'Confirmação de expectativas',
        'Maior êxito no negócio'
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Nossos Serviços
            </h1>
            <p className="text-xl text-white/90">
              Soluções completas e integradas para todas as suas necessidades 
              em comércio exterior e logística internacional.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section 
        ref={servicesRef.ref}
        className={`py-20 bg-background fade-in-section ${servicesRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <SectionHeader 
            subtitle="O Que Oferecemos"
            title="Soluções Completas"
            description="Da consultoria estratégica à execução operacional, cobrimos todas as etapas do seu projeto internacional."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                icon={service.icon}
                title={service.title}
                features={service.features}
                delay={index * 50}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section 
        ref={processRef.ref}
        className={`py-20 bg-muted/30 fade-in-section ${processRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <SectionHeader 
              subtitle="Nosso Processo"
              title="Como Trabalhamos"
              description="Um fluxo de trabalho estruturado para garantir resultados consistentes e previsíveis."
              centered
            />

            <div className="mt-12 space-y-6">
              <div className="flex items-start space-x-4 p-6 glass rounded-xl animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    Diagnóstico Inicial
                  </h3>
                  <p className="text-muted-foreground">
                    Análise detalhada das suas necessidades, objetivos e características da operação.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 glass rounded-xl animate-fade-in" style={{ animationDelay: '150ms' }}>
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    Proposta Personalizada
                  </h3>
                  <p className="text-muted-foreground">
                    Elaboração de solução customizada com cronograma, custos e resultados esperados.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 glass rounded-xl animate-fade-in" style={{ animationDelay: '300ms' }}>
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    Execução Monitorada
                  </h3>
                  <p className="text-muted-foreground">
                    Implementação com acompanhamento em tempo real e comunicação transparente.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 glass rounded-xl animate-fade-in" style={{ animationDelay: '450ms' }}>
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    Relatório e Otimização
                  </h3>
                  <p className="text-muted-foreground">
                    Análise de resultados e identificação de oportunidades de melhoria contínua.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
