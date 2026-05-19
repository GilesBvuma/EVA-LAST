'use client';

import Navbar from '@/components/Navbar';
import HeroCanvas from '@/components/HeroCanvas';
import ProductsSection from '@/components/ProductsSection';
import AboutSection from '@/components/AboutSection';
import FeaturesSection from '@/components/FeaturesSection';
import GallerySection from '@/components/GallerySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-charcoal overflow-x-clip">
      <Navbar />
      <HeroCanvas />
      <ProductsSection />
      <AboutSection />
      <FeaturesSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
