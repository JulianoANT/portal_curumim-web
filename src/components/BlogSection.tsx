import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight } from "lucide-react";
import blogImage from "@/assets/blog-1.jpg";

const articles = [
  {
    id: 1,
    title: "A Influência da Cultura Indígena na Arte Brasileira Contemporânea",
    excerpt: "Explorando como as tradições ancestrais continuam a inspirar artistas modernos e moldar nossa identidade cultural...",
    category: "Cultura",
    date: "15 Out 2025",
    image: blogImage,
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Música Popular: Das Raízes às Novas Gerações",
    excerpt: "Uma jornada pela evolução musical brasileira e como diferentes gerações mantêm vivas nossas tradições...",
    category: "Música",
    date: "12 Out 2025",
    image: blogImage,
    readTime: "7 min",
  },
  {
    id: 3,
    title: "Expressão e Identidade na Literatura Contemporânea",
    excerpt: "Como autores brasileiros modernos exploram temas de identidade, pertencimento e expressão cultural...",
    category: "Literatura",
    date: "10 Out 2025",
    image: blogImage,
    readTime: "6 min",
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Artigos do <span className="text-secondary">Blog</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Leituras que celebram nossa cultura e ampliam horizontes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Card 
              key={article.id}
              className="group hover:shadow-hover transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden h-56">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  {article.category}
                </Badge>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {article.date}
                  </span>
                  <span>• {article.readTime}</span>
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-grow">
                <p className="text-muted-foreground line-clamp-3">{article.excerpt}</p>
              </CardContent>
              
              <CardContent className="pt-0">
                <button className="text-primary font-medium flex items-center gap-2 group/link">
                  Ler mais
                  <ArrowRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="text-lg font-medium text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2">
            Ver Todos os Artigos
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
