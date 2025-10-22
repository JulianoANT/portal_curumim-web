import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";
import videoImage from "@/assets/video-1.jpg";

const videos = [
  {
    id: 1,
    title: "Documentário: Raízes Culturais do Brasil",
    duration: "28:45",
    views: "12k visualizações",
    thumbnail: videoImage,
  },
  {
    id: 2,
    title: "Entrevista: Artistas Contemporâneos Brasileiros",
    duration: "15:30",
    views: "8.5k visualizações",
    thumbnail: videoImage,
  },
  {
    id: 3,
    title: "Festival de Música Popular Brasileira 2025",
    duration: "42:18",
    views: "25k visualizações",
    thumbnail: videoImage,
  },
  {
    id: 4,
    title: "Arte Indígena: Tradição e Modernidade",
    duration: "20:15",
    views: "9.2k visualizações",
    thumbnail: videoImage,
  },
];

const VideoSection = () => {
  return (
    <section id="videos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Galeria de <span className="text-accent">Vídeos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Assista documentários, entrevistas e performances culturais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <Card 
              key={video.id}
              className="group hover:shadow-hover transition-all duration-300 cursor-pointer overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-primary text-primary-foreground rounded-full p-6 shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded text-sm font-medium">
                  {video.duration}
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-sm text-muted-foreground">{video.views}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-lg font-medium text-primary hover:text-primary/80 transition-colors">
            Carregar Mais Vídeos
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
