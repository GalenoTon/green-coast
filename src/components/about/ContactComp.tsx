import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

const ContactComp = () => {
  const contactRef = useIntersectionObserver({ threshold: 0.2 });
  const mapRef = useIntersectionObserver({ threshold: 0.3 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Mensagem Enviada!",
      description: "Entraremos em contato em breve.",
    });

    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      {/* <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Entre em Contato
            </h1>
            <p className="text-xl text-white/90">
              Estamos prontos para ajudar sua empresa a alcançar novos mercados. 
              Fale conosco e descubra como podemos colaborar.
            </p>
          </div>
        </div>
      </section> */}

      {/* Contact Section */}
      <section 
        ref={contactRef.ref}
        className={`bg-background fade-in-section ${contactRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="animate-fade-in">
              <SectionHeader 
                subtitle="Fale Conosco"
                title="Informações de Contato"
                description="Entre em contato através de qualquer um dos nossos canais. Estamos à disposição para atendê-lo."
              />

              <div className="space-y-6 mt-8">
                <div className="flex items-start space-x-4 p-6 glass rounded-xl hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Endereço</h3>
                    <p className="text-muted-foreground">
                      Rod. BR 101, Nº 3045, sala 04<br />
                      CEP: 88311-600 — Itajaí<br />
                      Santa Catarina, Brasil
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 glass rounded-xl hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Telefones</h3>
                    <p className="text-muted-foreground">
                      (47) 3240-0935<br />
                      (47) 9 9680-3907<br />
                      Segunda a Sexta: 8h às 18h
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 glass rounded-xl hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">E-mail</h3>
                    <p className="text-muted-foreground">
                      contato@greencoastcomex.com.br<br />
                      Resposta em até 24h
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 glass rounded-xl hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">WhatsApp</h3>
                    <p className="text-muted-foreground mb-3">
                      Atendimento rápido via WhatsApp<br />
                      (47) 9 9680-3907
                    </p>
                    <Button variant="outline" size="sm" className="text-primary border-primary">
                      Iniciar Conversa
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-fade-in" style={{ animationDelay: '150ms' }}>
              <div className="glass rounded-xl p-8">
                <h2 className="text-2xl font-heading font-bold text-foreground mb-6">
                  Envie Sua Mensagem
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Nome Completo *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      E-mail *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Telefone
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(11) 98765-4321"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Mensagem *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Como podemos ajudá-lo?"
                      rows={5}
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full gradient-accent hover:shadow-glow"
                  >
                    Enviar Mensagem
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Ao enviar este formulário, você concorda com nossa política de privacidade.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section 
        ref={mapRef.ref}
        className={`py-12 bg-muted/30 fade-in-section ${mapRef.isVisible ? 'is-visible' : ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="glass rounded-xl overflow-hidden h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.4070287447455!2d-48.6684942!3d-26.9076946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94d8ca1b0119b7e9%3A0x7d6f9c7b0119b7e9!2sRod.%20BR-101%2C%203045%20-%20Itajaí%20-%20SC%2C%2088311-600!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Green Coast"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactComp;
