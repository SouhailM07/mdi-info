import { getServerLocale } from "@/lib/i18n-server";
import { HeroSection } from "@/components/home/hero-section";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { FeaturedProducts } from "@/components/home/featured-products";
import { GamingShowcase } from "@/components/home/gaming-showcase";
import { WhyMdi } from "@/components/home/why-mdi";
import { PromoBanner } from "@/components/home/promo-banner";
import { NewsletterSection } from "@/components/home/newsletter-section";

export default async function HomePage() {
  const locale = await getServerLocale();

  return (
    <>
      <HeroSection />
      <CategoryShowcase locale={locale} />
      <FeaturedProducts locale={locale} />
      <GamingShowcase locale={locale} />
      <WhyMdi locale={locale} />
      <PromoBanner locale={locale} />
      <NewsletterSection locale={locale} />
    </>
  );
}
