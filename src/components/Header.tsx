import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contato');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src="/uploads/717cbd77-8d06-4451-8a0c-38bd63bed0e7.png" 
            alt="INCLUA Logo" 
            className="h-8 w-auto"
          />
          <h1 className="text-2xl font-bold text-primary">INCLUA</h1>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#sobre" className="text-foreground hover:text-primary transition-colors">
            Sobre
          </a>
          <a href="#servicos" className="text-foreground hover:text-primary transition-colors">
            Serviços
          </a>
          <Button 
            onClick={scrollToContact}
            variant="default"
            className="bg-primary hover:bg-primary/90"
          >
            Contato
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;