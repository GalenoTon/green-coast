interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

const SectionHeader = ({ subtitle, title, description, centered = false }: SectionHeaderProps) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <div className="inline-block mb-3">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            {subtitle}
          </span>
        </div>
      )}
      
      <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
        {title}
      </h2>
      
      {description && (
        <p className={`text-lg text-muted-foreground max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
