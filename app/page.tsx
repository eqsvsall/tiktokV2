import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategoryMarquee from '@/components/CategoryMarquee';
import ToolsGrid from '@/components/ToolsGrid';
import CategoryStats from '@/components/CategoryStats';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CategoryMarquee />
      <ToolsGrid />
      <CategoryStats />
      <Footer />
    </main>
  );
}
