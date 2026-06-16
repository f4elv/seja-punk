import { Hero } from "@/components/sections/hero";
import { Domains } from "@/components/sections/domains";
import { FeaturedArticles } from "@/components/sections/featured-articles";
import { Philosophy } from "@/components/sections/philosophy";
import { Newsletter } from "@/components/sections/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Domains />
      <FeaturedArticles />
      <Philosophy />
      <Newsletter />
    </>
  );
}
