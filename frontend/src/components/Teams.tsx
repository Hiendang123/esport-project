import { Trophy, Star } from "lucide-react";

const teams = [
  {
    name: "THUNDER STRIKE",
    game: "League of Legends",
    rank: "#1",
    wins: 48,
    logo: "⚡",
  },
  {
    name: "PHOENIX RISING",
    game: "Valorant",
    rank: "#2",
    wins: 42,
    logo: "🔥",
  },
  {
    name: "CYBER DRAGONS",
    game: "Mobile Legends",
    rank: "#3",
    wins: 39,
    logo: "🐉",
  },
  {
    name: "SHADOW WARRIORS",
    game: "PUBG Mobile",
    rank: "#4",
    wins: 35,
    logo: "⚔️",
  },
];

const Teams = () => {
  return (
    <section id="teams" className="py-24 relative overflow-hidden scroll-mt-28">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 glow-purple">
            ĐỘI HÌNH XUẤT SẮC
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Gặp gỡ những đội tuyển hàng đầu đang thống trị làng esports Việt Nam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teams.map((team, index) => (
            <div
              key={index}
              className="relative bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover-glow group"
            >
              {/* Rank Badge */}
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center font-display font-bold text-primary-foreground shadow-lg">
                {team.rank}
              </div>

              {/* Team Logo */}
              <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                {team.logo}
              </div>

              {/* Team Info */}
              <h3 className="text-xl font-display font-bold text-center mb-2">{team.name}</h3>
              <div className="text-xs text-primary text-center mb-4">{team.game}</div>

              {/* Stats */}
              <div className="flex items-center justify-center gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-1">
                  <Trophy className="w-4 h-4 text-accent" />
                  <span className="text-sm font-bold">{team.wins}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-secondary" />
                  <span className="text-sm font-bold">PRO</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teams;
