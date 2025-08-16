import { Card } from "@/components/ui/card";

const PhotoSection = () => {
  return (
    <section id="photo-section" className="min-h-screen bg-gradient-cyber py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h3 className="text-5xl md:text-6xl font-black text-glow-secondary mb-4">
            THE BIRTHDAY STAR
          </h3>
          <div className="w-32 h-1 bg-gradient-neon mx-auto rounded-full animate-pulse-glow" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo Display */}
          <div className="space-y-6">
            <Card className="glass p-8 hover-glow rounded-3xl border-2 border-primary/30">
              <div className="aspect-square rounded-2xl overflow-hidden border-2 border-primary/50 relative group">
                <img 
                  src="/lovable-uploads/84d8c7b0-34f3-4a6b-923c-cf606aa3b257.png" 
                  alt="Birthday Star" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Card>
            
            {/* Decorative elements around photo */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 text-3xl animate-float">⭐</div>
              <div className="absolute -top-6 -right-6 text-4xl animate-bounce-slow">🌟</div>
              <div className="absolute -bottom-4 -left-6 text-3xl animate-float">✨</div>
              <div className="absolute -bottom-6 -right-4 text-4xl animate-bounce-slow">💫</div>
            </div>
          </div>

          {/* Message Side */}
          <div className="space-y-8">
            <Card className="glass p-8 hover-scale rounded-3xl border-2 border-secondary/30">
              <div className="space-y-6">
                <h4 className="text-3xl font-bold text-glow-secondary">
                  🎉 Birthday Wishes 🎉
                </h4>
                <div className="space-y-4 text-lg">
                  <p className="animate-slide-in-up">
                    Another year older, another year more awesome! 🚀
                  </p>
                  <p className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
                    Hope your day is filled with laughter, cake, and all your favorite things! 🎂
                  </p>
                  <p className="animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
                    Here's to making more incredible memories together! 🥳
                  </p>
                </div>
              </div>
            </Card>

            <Card className="glass p-6 hover-scale rounded-3xl border-2 border-accent/30">
              <div className="text-center space-y-4">
                <div className="text-4xl animate-rotate-rainbow">🎊</div>
                <p className="text-xl font-semibold text-glow-accent">
                  May all your birthday wishes come true!
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhotoSection;