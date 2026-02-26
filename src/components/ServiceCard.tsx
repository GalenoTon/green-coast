import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  features: string[];
  delay?: number;
}

const ServiceCard = ({ icon: Icon, title, features, delay = 0 }: ServiceCardProps) => {
  return (
    <div 
      className="group glass rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-zoom-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:shadow-glow transition-all">
        <Icon className="h-8 w-8 text-white" />
      </div>
      
      <h3 className="text-2xl font-heading font-semibold text-foreground mb-4">
        {title}
      </h3>
      
      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-2 text-muted-foreground">
            <span className="text-primary mt-1">•</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <Button 
        variant="ghost" 
        className="w-full justify-between text-primary hover:text-accent hover:bg-accent/10 transition-all group"
      >
        Saiba Mais
        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
};

export default ServiceCard;
