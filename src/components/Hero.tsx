import heroVideo from "@/assets/hero-video.mp4";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-background/50 via-background/40 to-background/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 pt-32 md:pt-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Bem-vindo ao{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Portal Curumim
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground max-w-2xl mx-auto font-medium">
            Conectando você à Amazônia através de conteúdos sobre cultura, história e os temas que fazem nossa região pulsar
          </p>
          
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 max-w-3xl mx-auto border border-border shadow-soft">
            <p className="text-lg text-foreground/90 mb-4">
              <span className="font-bold text-primary">Curumim</span> vem do Tupi e significa <span className="font-semibold">"criança"</span>, símbolo da curiosidade e futuro.
            </p>
            <p className="text-base text-muted-foreground">
              Além do portal, também temos um podcast: <span className="font-bold text-primary">Fala aí, Curumim</span> - um bate-papo descontraído sobre os temas que fazem a Amazônia pulsar.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
