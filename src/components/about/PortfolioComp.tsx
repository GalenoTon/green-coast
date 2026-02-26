import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Clock, MapPin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

type CaseCategory = 'all' | 'importacao' | 'exportacao' | 'consultoria' | 'logistica';

interface Case {
  id: number;
  category: CaseCategory;
  title: string;
  client: string;
  country: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  duration: string;
  testimonial: string;
}

const PortfolioComp = () => {
  const [activeFilter, setActiveFilter] = useState<CaseCategory>('all');
  const casesRef = useIntersectionObserver({ threshold: 0.1 });

  const cases: Case[] = [
    {
      id: 1,
      category: 'exportacao',
      title: 'Exportação de Equipamentos Industriais',
      client: 'Indústria Metalúrgica',
      country: 'Alemanha',
      summary: 'Projeto completo de exportação de maquinário pesado para cliente europeu',
      challenge: 'Primeira exportação da empresa, necessitando estruturação completa do processo e adequação às normas europeias.',
      solution: 'Desenvolvemos estratégia customizada incluindo classificação fiscal, certificações CE, logística especializada e planejamento tributário.',
      results: [
        'Redução de 25% nos custos tributários',
        'Certificação CE obtida em 45 dias',
        'Economia de €120.000 em logística',
        'Contrato de longo prazo estabelecido'
      ],
      duration: '6 meses',
      testimonial: '"A TradeFlow transformou nossa primeira exportação em um sucesso. Seu conhecimento técnico e suporte constante foram fundamentais."'
    },
    {
      id: 2,
      category: 'importacao',
      title: 'Importação de Componentes Eletrônicos',
      client: 'Tech Solutions',
      country: 'China',
      summary: 'Otimização de processo de importação recorrente com redução de custos',
      challenge: 'Alto custo de importação e demora no desembaraço aduaneiro impactando a produção.',
      solution: 'Implementação de regime de drawback, reclassificação NCM e processo acelerado de desembaraço.',
      results: [
        '40% de redução em impostos',
        'Tempo de desembaraço reduzido em 60%',
        'Economia anual de R$ 2,5 milhões',
        'Fluxo de caixa otimizado'
      ],
      duration: '3 meses',
      testimonial: '"Os resultados superaram nossas expectativas. A economia gerada nos tornou mais competitivos no mercado."'
    },
    {
      id: 3,
      category: 'consultoria',
      title: 'Consultoria Estratégica de Expansão',
      client: 'Grupo Alimentício',
      country: 'Estados Unidos',
      summary: 'Análise de viabilidade e estruturação para entrada no mercado norte-americano',
      challenge: 'Empresa buscava expandir operações para os EUA sem conhecimento do mercado e regulamentações locais.',
      solution: 'Estudo de mercado completo, análise regulatória FDA, estruturação logística e plano de entrada gradual.',
      results: [
        'Entrada bem-sucedida em 3 estados',
        'Parcerias com 5 distribuidores locais',
        'Faturamento de US$ 5M no primeiro ano',
        'Certificações FDA obtidas'
      ],
      duration: '9 meses',
      testimonial: '"A consultoria da TradeFlow foi essencial para nosso sucesso internacional. Profissionalismo exemplar."'
    },
    {
      id: 4,
      category: 'logistica',
      title: 'Logística Integrada Multimodal',
      client: 'Grupo Automotivo',
      country: 'México',
      summary: 'Implementação de solução logística integrada para operação just-in-time',
      challenge: 'Necessidade de sincronização perfeita entre fornecedores mexicanos e linha de produção brasileira.',
      solution: 'Solução multimodal com armazenagem estratégica, tracking em tempo real e gestão de inventário automatizada.',
      results: [
        '99,8% de pontualidade nas entregas',
        'Redução de 35% em custos de estoque',
        'Zero paradas de linha em 12 meses',
        'ROI alcançado em 8 meses'
      ],
      duration: '12 meses',
      testimonial: '"A solução integrada trouxe previsibilidade e eficiência que não imaginávamos ser possível."'
    },
    {
      id: 5,
      category: 'importacao',
      title: 'Importação de Matéria-Prima Química',
      client: 'Indústria Química',
      country: 'Índia',
      summary: 'Estruturação de processo de importação com foco em compliance e segurança',
      challenge: 'Produto classificado como perigoso, exigindo licenças especiais e cuidados rigorosos.',
      solution: 'Gestão completa de licenciamento, adequação a normas de segurança, seguro especializado e logística certificada.',
      results: [
        '100% de conformidade regulatória',
        'Zero incidentes em 18 meses',
        'Processo de licenciamento otimizado',
        'Economia de 20% em seguros'
      ],
      duration: '4 meses',
      testimonial: '"Segurança e compliance sem comprometer eficiência. A TradeFlow entende as necessidades da indústria química."'
    },
    {
      id: 6,
      category: 'exportacao',
      title: 'Exportação de Produtos Agrícolas',
      client: 'Cooperativa Agrícola',
      country: 'Emirados Árabes',
      summary: 'Abertura de novo mercado para produtos orgânicos certificados',
      challenge: 'Exigências rigorosas de certificação orgânica e halal, além de logística refrigerada complexa.',
      solution: 'Obtenção de certificações internacionais, parceria com operadores logísticos especializados e estruturação de canal de vendas.',
      results: [
        'Certificações orgânica e halal obtidas',
        'Contrato de fornecimento de 3 anos',
        'Premiação de 45% sobre mercado doméstico',
        'Expansão para 4 países adicionais'
      ],
      duration: '7 meses',
      testimonial: '"Transformaram um sonho em realidade. Hoje exportamos para países que nem imaginávamos alcançar."'
    }
  ];

  const filteredCases = activeFilter === 'all' 
    ? cases 
    : cases.filter(c => c.category === activeFilter);

  const filters: { label: string; value: CaseCategory }[] = [
    { label: 'Todos', value: 'all' },
    { label: 'Importação', value: 'importacao' },
    { label: 'Exportação', value: 'exportacao' },
    { label: 'Consultoria', value: 'consultoria' },
    { label: 'Logística', value: 'logistica' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      {/* <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Nosso Portfólio
            </h1>
            <p className="text-xl text-white/90">
              Casos de sucesso que demonstram nossa expertise e resultados 
              entregues para clientes de diversos setores.
            </p>
          </div>
        </div>
      </section> */}

      {/* Filters */}
      <section className="py-8 bg-background top-20 z-40 border-b border-border">
      <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Nosso Portfólio
            </h1>
            <p className="">
              Casos de sucesso que demonstram nossa expertise e resultados 
              entregues para clientes de diversos setores.
            </p>
          </div>
        <div className="container mx-auto px-4 pt-10">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                variant={activeFilter === filter.value ? 'default' : 'outline'}
                onClick={() => setActiveFilter(filter.value)}
                className={activeFilter === filter.value ? 'bg-primary' : ''}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section 
        ref={casesRef.ref}
        className={`py-10  bg-background fade-in-section ${casesRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCases.map((caseItem, index) => (
              <Dialog key={caseItem.id}>
                <DialogTrigger asChild>
                  <div 
                    className="group glass rounded-xl p-6 cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase">
                        {caseItem.category}
                      </span>
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                    </div>

                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {caseItem.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4">
                      <span className="font-semibold">{caseItem.client}</span> • {caseItem.country}
                    </p>

                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {caseItem.summary}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{caseItem.duration}</span>
                      </div>
                      
                      <Button variant="ghost" size="sm" className="text-primary group-hover:text-accent">
                        Ver Detalhes
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </DialogTrigger>

                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-heading">{caseItem.title}</DialogTitle>
                    <DialogDescription>
                      <span className="font-semibold">{caseItem.client}</span> • {caseItem.country} • {caseItem.duration}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-6 pt-4">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Desafio</h4>
                      <p className="text-muted-foreground">{caseItem.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Solução</h4>
                      <p className="text-muted-foreground">{caseItem.solution}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                        <TrendingUp className="h-5 w-5 text-primary mr-2" />
                        Resultados
                      </h4>
                      <ul className="space-y-2">
                        {caseItem.results.map((result, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="text-primary mt-1">✓</span>
                            <span className="text-muted-foreground">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4 border-l-4 border-primary">
                      <p className="text-muted-foreground italic">{caseItem.testimonial}</p>
                      <p className="text-sm text-muted-foreground mt-2">— {caseItem.client}</p>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioComp;
