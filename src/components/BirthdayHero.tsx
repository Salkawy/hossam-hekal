import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/birthday-hero-bg.jpg";

const BirthdayHero = () => {
  return (
    <section 
      className="min-h-screen flex items-center justify-center relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-background/20 backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10 text-center space-y-8 px-4 max-w-4xl mx-auto">
        {/* Main Title */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black text-glow-primary animate-fade-in-scale">
            HAPPY
          </h1>
          <h2 className="text-4xl md:text-6xl font-black text-glow-primary animate-pulse-glow">
            happy birthday to u ✨
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-foreground/90 animate-slide-in-up text-glow-accent">
          Hope your special day is absolutely amazing! 🎉
        </p>

        {/* CTA Button */}
        <div className="animate-slide-in-up">
          <Button 
            variant="neon"
            size="xl" 
            className="text-2xl px-8 py-6 rounded-full font-bold"
            onClick={() => document.getElementById('photo-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            ✨ See More ✨
          </Button>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 text-4xl animate-float">🎈</div>
        <div className="absolute top-32 right-20 text-5xl animate-bounce-slow">🎂</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-float">🎊</div>
        <div className="absolute bottom-32 right-10 text-4xl animate-bounce-slow">🎁</div>
      </div>
    </section>
  );
};

export default BirthdayHero;