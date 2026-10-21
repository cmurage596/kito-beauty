import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroBanner } from '@/components/home/HeroBanner';
import { BrandShowcase } from '@/components/home/BrandShowcase';
import { SkinConcernSection } from '@/components/home/SkinConcernSection';
import { ProductGrid } from '@/components/home/ProductGrid';
import { TrustBadges } from '@/components/home/TrustBadges';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Annmed Surgicare Supplies | Premium Skincare & Cosmetics</title>
        <meta name="description" content="Discover authentic skincare and cosmetics from CeraVe, The Ordinary, La Roche-Posay & more. Fast delivery to your preferred pickup location. 100% genuine products guaranteed." />
      </Helmet>
      
      <Navbar />
      
      <main>
        <HeroBanner />
        <TrustBadges />
        
        <ProductGrid 
          title="Best Sellers"
          subtitle="Customer Favorites"
          description="Our most-loved products, trusted by thousands of happy customers"
          filter="bestsellers"
          limit={4}
        />
        
        <SkinConcernSection />
        
        <ProductGrid 
          title="New Arrivals"
          subtitle="Just Landed"
          description="The latest additions to our curated collection"
          filter="new"
          limit={4}
        />
        
        <BrandShowcase />
        
        <ProductGrid 
          title="Flash Sale"
          subtitle="Limited Time"
          description="Premium skincare at unbeatable prices. Don't miss out!"
          filter="sale"
          limit={4}
        />
      </main>
      
      <Footer />
    </>
  );
};

export default Index;
