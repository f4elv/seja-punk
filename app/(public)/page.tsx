import { Hero } from "@/components/sections/hero";
import { FeaturedArticles } from "@/components/sections/featured-articles";
import { DomainsSection } from "@/components/sections/domains";
import { NewsletterSection } from "@/components/sections/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedArticles />
      <DomainsSection />
      <NewsletterSection />
    </>
  );
}
