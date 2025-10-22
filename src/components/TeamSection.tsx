import team1 from "@/assets/team-1.png";
import team2 from "@/assets/team-2.png";
import team3 from "@/assets/team-3.png";

const TeamSection = () => {
  const teamMembers = [
    {
      image: team1,
      title: "SOMOS ESTUDANTE DE",
      subtitle: "JORNALISMO",
      members: [
        { name: "ORLANDO MENEZES", instagram: "@orlando__menezes" },
        { name: "MARIA AMÂNCIO", instagram: "@_m.oudaa_" },
      ]
    },
    {
      image: team2,
      title: "NOSSA MISSÃO É LEVAR",
      subtitle: "INFORMAÇÃO E CULTURA SOBRE A AMAZÔNIA!",
      members: [
        { name: "AMANDA GABRIELE", instagram: "@gabiolv_" },
        { name: "JULIANE FREITAS", instagram: "@j.freitazzz" },
      ]
    },
    {
      image: team3,
      title: "ACOMPANHE NOSSAS",
      subtitle: "PUBLICAÇÕES E OUÇA NOSSO PODCAST!",
      members: [
        { name: "SUELLEM LIMA", instagram: "@suellem.lima710" },
        { name: "EDUARDA LOPES", instagram: "@eduarda_lopess" },
      ]
    }
  ];

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative elements similar to Instagram posts */}
      <div className="absolute top-10 left-10 w-16 h-16 border-8 border-white/20 rotate-45" />
      <div className="absolute bottom-10 right-10 w-20 h-20 rounded-full bg-white/10" />
      <div className="absolute top-1/2 right-20 w-12 h-12 bg-white/10" />
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((slide, index) => (
            <div 
              key={index}
              className="relative animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-center mb-6">
                <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 leading-tight">
                  {slide.title}
                </h3>
                <h2 className="text-white text-3xl md:text-4xl font-black leading-tight" 
                    style={{ 
                      textShadow: '3px 3px 0 rgba(0,0,0,0.2)',
                      letterSpacing: '0.05em'
                    }}>
                  {slide.subtitle}
                </h2>
              </div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-hover">
                <img 
                  src={slide.image} 
                  alt={`Equipe ${index + 1}`}
                  className="w-full h-auto"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-white text-4xl md:text-5xl font-black mb-4">
            Conheça Nossa Equipe
          </h2>
          <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto">
            Estudantes de jornalismo comprometidos em levar informação e cultura sobre a Amazônia
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
