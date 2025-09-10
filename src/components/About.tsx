import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-foreground mb-8">
            Sobre a INCLUA
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-gradient-card p-8 shadow-card">
              <div className="w-16 h-16 rounded-full bg-inclua-green/30 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">👩‍🏫</span>
              </div>
              <h3 className="text-xl font-medium text-foreground mb-4">
                Formação de Professores
              </h3>
              <p className="text-muted-foreground">
                Capacitamos educadores com metodologias inovadoras e práticas inclusivas, 
                preparando-os para os desafios reais da sala de aula.
              </p>
            </Card>
            
            <Card className="bg-gradient-card p-8 shadow-card">
              <div className="w-16 h-16 rounded-full bg-inclua-blue/30 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🏫</span>
              </div>
              <h3 className="text-xl font-medium text-foreground mb-4">
                Cursos Institucionais
              </h3>
              <p className="text-muted-foreground">
                Desenvolvemos programas personalizados para prefeituras e escolas particulares, 
                adaptados às necessidades específicas de cada instituição.
              </p>
            </Card>
          </div>
          
          <Card className="bg-card/70 backdrop-blur-sm p-8 shadow-soft">
            <p className="text-lg text-foreground leading-relaxed">
              Nossa missão é <strong>fortalecer professores</strong> e <strong>ampliar possibilidades</strong> 
              no cenário educacional, sempre com o olhar voltado para a inclusão verdadeira e 
              a transformação social através da educação.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;