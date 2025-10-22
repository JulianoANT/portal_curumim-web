import { Instagram, Youtube, Facebook, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import tribalPattern from "@/assets/tribal-pattern.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12 relative">
      {/* Tribal Pattern at top */}
      <div className="w-full h-12 overflow-hidden absolute top-0 left-0 rotate-180">
        <img 
          src={tribalPattern} 
          alt="" 
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="container mx-auto px-4 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              Portal Curumim
            </h3>
            <p className="text-muted-foreground">
              Seu portal de cultura, arte e expressão brasileira
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Conteúdo</h4>
            <ul className="space-y-2">
              <li>
                <a href="#podcasts" className="text-muted-foreground hover:text-primary transition-colors">
                  Podcasts
                </a>
              </li>
              <li>
                <a href="#blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#videos" className="text-muted-foreground hover:text-primary transition-colors">
                  Vídeos
                </a>
              </li>
            </ul>
          </div>

          {/* Sobre */}
          <div>
            <h4 className="font-semibold mb-4">Sobre</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Quem Somos
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Equipe
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Receba novidades no seu email
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 Portal Curumim. Todos os direitos reservados.
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/portal.curumim/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
