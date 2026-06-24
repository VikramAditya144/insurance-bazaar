import { Nav } from "@/components/Nav";
import { Hero } from "@/sections/Hero";
import { Comparison } from "@/sections/Comparison";
import { Why } from "@/sections/Why";
import { HowItWorks } from "@/sections/HowItWorks";
import { Trust } from "@/sections/Trust";
import { Products } from "@/sections/Products";
import { Testimonials } from "@/sections/Testimonials";
import { FinalCTA } from "@/sections/FinalCTA";
import { Footer } from "@/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main" className="relative">
        <Hero />
        <Comparison />
        <Why />
        <HowItWorks />
        <Trust />
        <Products />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      {/* Structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Insurance Bazaar",
            url: "https://insurancebazaar.com",
            description:
              "Compare policies, find the best price, and get insured in under 60 seconds.",
            sameAs: [],
            offers: [
              "Health Insurance",
              "Life Insurance",
              "Motor Insurance",
              "Travel Insurance",
              "Business Insurance",
            ].map((name) => ({
              "@type": "Offer",
              name,
              category: "Insurance",
            })),
          }),
        }}
      />
    </>
  );
}
