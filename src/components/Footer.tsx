const Footer = () => {
  return (
    <footer className="bg-foreground/5 py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="mb-4">
            <img 
              src="/uploads/717cbd77-8d06-4451-8a0c-38bd63bed0e7.png" 
              alt="INCLUA Logo" 
              className="h-16 w-auto mx-auto"
            />
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} INCLUA. Fortalecendo professores, ampliando possibilidades.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;