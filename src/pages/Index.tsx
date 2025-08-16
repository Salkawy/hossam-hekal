import BirthdayHero from "@/components/BirthdayHero";
import PhotoSection from "@/components/PhotoSection";
import MemoryLane from "@/components/MemoryLane";
import FloatingParticles from "@/components/FloatingParticles";

const Index = () => {
  return (
    <div className="min-h-screen">
      <FloatingParticles />
      <BirthdayHero />
      <PhotoSection />
      <MemoryLane />
    </div>
  );
};

export default Index;
