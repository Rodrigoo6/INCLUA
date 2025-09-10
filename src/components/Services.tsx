import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      title: "Formação Continuada",
      description: "Programas de desenvolvimento profissional para educadores, com foco em práticas inclusivas e metodologias ativas.",
      color: "bg-inclua-purple/20",
      icon: "📚"
    },
    {
      title: "Consultoria Educacional",
      description: "Assessoria especializada para implementação de políticas de inclusão e melhoria dos processos educacionais.",
      color: "bg-inclua-coral/20",
      icon: "💡"
    },
    {
      title: "Cursos Personalizados",
      description: "Desenvolvimento de conteúdos específicos para atender as necessidades únicas de cada instituição de ensino.",
      color: "bg-inclua-yellow/20",
      icon: "🎯"
    },
    {
      title: "Workshops Práticos",
      description: "Oficinas hands-on que conectam teoria e prática, preparando professores para situações reais da sala de aula.",
      color: "bg-inclua-green/20",
      icon: "🛠️"
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-foreground mb-6">
              Nossos Serviços
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Oferecemos soluções completas para transformar a educação através da formação 
              docente e do desenvolvimento de práticas inclusivas.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="p-6 shadow-card hover:shadow-soft transition-all duration-300 hover:scale-105">
                <div className={`w-12 h-12 rounded-full ${service.color} flex items-center justify-center mb-4`}>
                  <span className="text-xl">{service.icon}</span>
                </div>
                <h3 className="text-lg font-medium text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;