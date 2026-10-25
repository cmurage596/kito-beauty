import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { PRESS } from "@/lib/motion";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Kito Beauty</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Navbar />
      <main id="main" className="flex min-h-[60vh] items-center justify-center bg-secondary px-4">
        <div className="text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">Error 404</p>
          <h1 className="heading-lg mb-4">Page not found</h1>
          <p className="mb-8 text-muted-foreground">The page you're looking for doesn't exist or has moved.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="hero" className={PRESS}>
              <Link to="/">Go to Home</Link>
            </Button>
            <Button asChild variant="outline" className={PRESS}>
              <Link to="/shop">Browse Products</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
