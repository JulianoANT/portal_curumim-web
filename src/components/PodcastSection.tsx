import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Clock } from "lucide-react";
import podcastImage from "@/assets/podcast-1.jpg";

const podcasts = [
  {
    id: 1,
    title: "Vozes da Cultura",
    description: "Conversas sobre arte, música e tradições brasileiras",
    duration: "45 min",
    image: podcastImage,
  },
  {
    id: 2,
    title: "Histórias Ancestrais",
    description: "Explorando as raízes culturais do Brasil",
    duration: "38 min",
    image: podcastImage,
  },
  {
    id: 3,
    title: "Expressão Moderna",
    description: "A cultura contemporânea brasileira em debate",
    duration: "52 min",
    image: podcastImage,
  },
];

const PodcastSection = () => {
  return (
    <section id="podcasts" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos <span className="text-primary">Podcasts</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ouça conversas inspiradoras sobre cultura, arte e expressão brasileira
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {podcasts.map((podcast, index) => (
            <Card 
              key={podcast.id} 
              className="group hover:shadow-hover transition-all duration-300 cursor-pointer overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={podcast.image} 
                  alt={podcast.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button size="lg" className="rounded-full shadow-lg">
                    <Play className="mr-2 h-5 w-5" />
                    Ouvir Agora
                  </Button>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {podcast.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4" />
                  {podcast.duration}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{podcast.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Ver Todos os Podcasts
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PodcastSection;
