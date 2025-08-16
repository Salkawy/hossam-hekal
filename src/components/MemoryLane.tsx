import { Card } from "@/components/ui/card";

const MemoryLane = () => {
  const memories = [
    {
      emoji: "🤝",
      title: "Best Friend Goals",
      message: "From the moment we met, I knew we'd be partners in crime!"
    },
    {
      emoji: "😂",
      title: "Endless Laughs", 
      message: "No one makes me laugh like you do - even your bad jokes are gold!"
    },
    {
      emoji: "🌟",
      title: "Shining Bright",
      message: "Your positive energy lights up every room you walk into!"
    },
    {
      emoji: "🎯",
      title: "Goals Crusher",
      message: "Watching you achieve your dreams has been absolutely inspiring!"
    }
  ];

  return (
    <section className="min-h-screen bg-gradient-party py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h3 className="text-5xl md:text-6xl font-black text-glow-primary mb-4">
            MEMORY LANE
          </h3>
          <p className="text-xl text-foreground/80">
            Some of my favorite things about you! 💫
          </p>
        </div>

        {/* Memory Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {memories.map((memory, index) => (
            <Card 
              key={index}
              className="glass p-8 hover-glow rounded-3xl border-2 border-accent/20 animate-fade-in-scale"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-center space-y-6">
                <div className="text-6xl animate-bounce-slow">
                  {memory.emoji}
                </div>
                <h4 className="text-2xl font-bold text-glow-secondary">
                  {memory.title}
                </h4>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  {memory.message}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-16">
          <Card className="glass p-8 rounded-3xl border-2 border-primary/30 max-w-2xl mx-auto">
            <div className="space-y-4">
              <div className="text-5xl animate-bounce-slow">🎂</div>
              <h4 className="text-3xl font-bold text-glow-primary">
                Have the Best Day Ever!
              </h4>
              <p className="text-xl text-foreground/90">
                You deserve all the happiness in the world on your special day!
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default MemoryLane;