import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import ProductTeaser from './components/ProductTeaser';
import Philosophy from './components/Philosophy';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BrandIntro />
        <Philosophy />
        <ProductTeaser />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}