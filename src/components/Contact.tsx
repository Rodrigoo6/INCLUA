import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const Contact = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/5511911246970", "_blank");
  };

  const handleEmail = () => {
    window.location.href = "mailto:inclua.formacao@gmail.com";
  };

  return (
    <section id="contato" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-8">
            Entre em Contato
          </h2>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Vamos conversar sobre como podemos fortalecer a educação em sua instituição. 
            Entre em contato conosco e descubra as possibilidades!
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="bg-gradient-card p-8 shadow-card">
              <div className="w-16 h-16 rounded-full bg-inclua-green/30 flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-inclua-green" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-4">
                Telefone / WhatsApp
              </h3>
              <p className="text-muted-foreground mb-6">
                Fale conosco diretamente pelo WhatsApp
              </p>
              <Button 
                onClick={handleWhatsApp}
                className="bg-inclua-green hover:bg-inclua-green/90 text-white w-full"
              >
                (11) 91124-6970
              </Button>
            </Card>
            
            <Card className="bg-gradient-card p-8 shadow-card">
              <div className="w-16 h-16 rounded-full bg-inclua-coral/30 flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-inclua-coral" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-4">
                E-mail
              </h3>
              <p className="text-muted-foreground mb-6">
                Envie sua mensagem por e-mail
              </p>
              <Button 
                onClick={handleEmail}
                className="bg-inclua-coral hover:bg-inclua-coral/90 text-white w-full"
              >
                inclua.formacao@gmail.com
              </Button>
            </Card>
          </div>
          
          <Card className="bg-card/70 backdrop-blur-sm p-8 shadow-soft">
            <h3 className="text-xl font-medium text-foreground mb-4">
              Vamos construir juntos um futuro mais inclusivo na educação!
            </h3>
            <p className="text-muted-foreground">
              A INCLUA está pronta para apoiar sua instituição na jornada de transformação educacional.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;