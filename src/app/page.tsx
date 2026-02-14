import { AnimatedGlobe } from "@/components/AnimatedGlobe";
import { YashiroHero } from "@/components/YashiroHero";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AnimatedGlobe />

      <section className="relative z-10 sticky top-0">
        <YashiroHero />
      </section>
    </main>
  );
}
