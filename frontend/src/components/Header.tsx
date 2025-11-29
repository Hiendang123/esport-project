import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Trang chủ", targetId: "hero" },
  { label: "Giới thiệu", targetId: "about" },
  { label: "Giải đấu", targetId: "tournaments" },
  { label: "Đội tuyển", targetId: "teams" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleScrollTo = (targetId: string) => {
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-primary/20 shadow-[0_0_25px_hsl(var(--neon-cyan)/0.25)]"
          : "bg-gradient-to-b from-background/80 to-transparent",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/40 flex items-center justify-center transition-all group-hover:shadow-[0_0_20px_hsl(var(--neon-cyan)/0.5)]">
              <Gamepad2 className="w-6 h-6 text-primary" />
            </div>
            <div className="leading-tight">
              <span className="block text-xs uppercase tracking-[0.25em] text-muted-foreground">
                Elite
              </span>
              <span className="block text-lg font-display font-black">Esports</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.targetId}
                onClick={() => handleScrollTo(item.targetId)}
                className="text-sm uppercase tracking-[0.1em] text-muted-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/auth?mode=signin">
              <Button
                variant="ghost"
                className="border border-primary/30 hover:border-primary/60 text-foreground hover:text-primary"
              >
                Đăng nhập
              </Button>
            </Link>
            <Link to="/auth?mode=signup">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)]">
                Đăng ký
              </Button>
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg border border-border text-foreground hover:border-primary/60 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Mở menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-6 space-y-4 animate-fade-in">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <button
                  type="button"
                  key={item.targetId}
                  onClick={() => handleScrollTo(item.targetId)}
                  className="w-full text-left px-4 py-3 rounded-lg bg-card border border-border text-sm uppercase tracking-[0.1em] text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="grid gap-2">
              <Link to="/auth?mode=signin">
                <Button
                  variant="outline"
                  className="w-full border-primary/40 hover:border-primary/60 text-foreground hover:text-primary"
                >
                  Đăng nhập
                </Button>
              </Link>
              <Link to="/auth?mode=signup">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_18px_hsl(var(--neon-cyan)/0.4)]">
                  Đăng ký
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
