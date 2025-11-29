import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-esports.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 scroll-mt-28">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Esports arena with professional gamers competing"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-6xl md:text-8xl font-display font-black mb-6 glow-cyan animate-fade-in">
          ELITE
          <span className="block text-primary">ESPORTS</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Nơi những chiến binh điện tử hội tụ. Thi đấu, chinh phục và trở thành huyền thoại.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Link to="/auth">
            <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold hover-glow">
              Tham Gia Ngay
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary/10">
            Xem Giải Đấu
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
          <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">100K+</div>
            <div className="text-sm md:text-base text-muted-foreground">Người Chơi</div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <div className="text-4xl md:text-5xl font-display font-bold text-secondary mb-2">500+</div>
            <div className="text-sm md:text-base text-muted-foreground">Giải Đấu</div>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">$2M+</div>
            <div className="text-sm md:text-base text-muted-foreground">Giải Thưởng</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
