import { LucideIcon } from 'lucide-react';
import { ExternalLink } from 'lucide-react';

interface UtilityCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

const UtilityCard = ({ icon: Icon, title, description, delay = 0 }: UtilityCardProps) => {
  return (
    <div 
      className="group glass-dark rounded-lg p-5 hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
          <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-base font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
            {title}
          </h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        
        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
      </div>
    </div>
  );
};

export default UtilityCard;
