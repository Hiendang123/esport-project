import { Button } from "@/components/ui/button";
import { Calendar, Trophy, Users } from "lucide-react";

const tournaments = [
  {
    title: "SUMMER CHAMPIONSHIP 2024",
    game: "League of Legends",
    prize: "$50,000",
    date: "15/06 - 30/06/2024",
    teams: 32,
    status: "Đang diễn ra",
    color: "from-neon-cyan to-neon-purple",
  },
  {
    title: "MOBILE LEGENDS PRO LEAGUE",
    game: "Mobile Legends",
    prize: "$30,000",
    date: "01/07 - 15/07/2024",
    teams: 24,
    status: "Sắp bắt đầu",
    color: "from-neon-purple to-neon-magenta",
  },
  {
    title: "VALORANT MASTERS",
    game: "Valorant",
    prize: "$40,000",
    date: "20/07 - 05/08/2024",
    teams: 16,
    status: "Đăng ký",
    color: "from-neon-magenta to-neon-green",
  },
];

const Tournaments = () => {
  return (
    <section id="tournaments" className="py-24 bg-muted/30 scroll-mt-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 glow-cyan">
            GIẢI ĐẤU NỔI BẬT
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tham gia các giải đấu lớn nhất, tranh tài với những đối thủ mạnh nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tournaments.map((tournament, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover-glow group"
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-r ${tournament.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute top-4 right-4">
                  <span className="bg-background/80 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full">
                    {tournament.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="text-xs text-primary font-bold mb-2">{tournament.game}</div>
                <h3 className="text-xl font-display font-bold mb-4">{tournament.title}</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Trophy className="w-4 h-4 text-primary" />
                    <span>Giải thưởng: <strong className="text-foreground">{tournament.prize}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{tournament.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{tournament.teams} đội tham gia</span>
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                  Xem Chi Tiết
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tournaments;
