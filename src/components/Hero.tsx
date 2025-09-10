import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contato');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero pt-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <img 
              src="/uploads/1616ee2d-4a83-46f1-af25-be0ed2b0d8c5.png" 
              alt="INCLUA - Fortalecendo professores criando possibilidades" 
              className="w-full max-w-xs mx-auto h-auto animate-float"
            />
          </div>
          
          <Card className="bg-card/90 backdrop-blur-sm shadow-card p-8 mb-8">
            <h2 className="text-lg md:text-xl font-light text-foreground mb-6 leading-relaxed">
              Inclusão de verdade, formação docente voltada para o olhar do chão da escola
            </h2>
            
            <p className="text-base text-muted-foreground mb-8 max-w-2xl mx-auto">
              Oferecemos formação especializada para professores e desenvolvemos cursos 
              personalizados para prefeituras e escolas particulares, sempre com foco na 
              inclusão e na realidade educacional brasileira.
            </p>
            
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-medium rounded-full shadow-soft transition-all hover:shadow-lg hover:scale-105"
            >
              Entre em Contato
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Hero;