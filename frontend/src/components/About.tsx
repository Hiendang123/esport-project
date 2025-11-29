import { Trophy, Users, Zap, Target } from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "Giải Đấu Chuyên Nghiệp",
    description: "Tham gia các giải đấu esports hàng đầu với giải thưởng hấp dẫn và cơ hội trở thành pro player.",
  },
  {
    icon: Users,
    title: "Cộng Đồng Mạnh Mẽ",
    description: "Kết nối với hàng nghìn game thủ tài năng, xây dựng đội hình và chinh phục đỉnh cao.",
  },
  {
    icon: Zap,
    title: "Livestream HD",
    description: "Xem trực tiếp các trận đấu kịch tính với chất lượng cao, bình luận viên chuyên nghiệp.",
  },
  {
    icon: Target,
    title: "Đào Tạo Chuyên Sâu",
    description: "Học hỏi từ các pro player, nâng cao kỹ năng và chiến thuật để vươn tầm thế giới.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden scroll-mt-28">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-neon-cyan/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 glow-purple">
            VÌ SAO CHỌN CHÚNG TÔI?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Nền tảng esports hàng đầu Việt Nam, nơi đam mê và tài năng được tôn vinh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover-glow group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
