import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { TrustBar } from '@/components/home/TrustBar';
import { ConcernChips } from '@/components/home/ConcernChips';
import { ProductGrid } from '@/components/home/ProductGrid';
import { RoutineFinder } from '@/components/home/RoutineFinder';
import { RoutineSets } from '@/components/home/RoutineSets';
import { BrandShowcase } from '@/components/home/BrandShowcase';
import { DeliverySteps } from '@/components/home/DeliverySteps';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Kito Beauty | Genuine Skincare in Kenya</title>
        <meta name="description" content="Genuine skincare from CeraVe, The Ordinary, La Roche-Posay and more. Free delivery in Nairobi CBD and Pickup Mtaani countrywide. Order on WhatsApp." />
      </Helmet>

      <Navbar />

      <main id="main">
        <Hero />
        <TrustBar />
        <ConcernChips />

        <ProductGrid
          title="Best Sellers"
          subtitle="Customer favourites"
          description="Our most-loved products."
          filter="bestsellers"
          limit={4}
        />

        <RoutineFinder />
        <RoutineSets />

        <ProductGrid
          title="New Arrivals"
          subtitle="Just landed"
          description="The latest additions to our range."
          filter="new"
          limit={4}
        />

        <BrandShowcase />
        <DeliverySteps />

        <ProductGrid
          title="On Sale"
          subtitle="Selected offers"
          description="Products currently at a reduced price."
          filter="sale"
          limit={4}
        />
      </main>

      <Footer />
    </>
  );
};

export default Index;
