import Hero from "@/components/Hero";
import WhyCards from "@/components/WhyCards";
import ExampleInsights from "@/components/ExampleInsights";
import HowItWorks from "@/components/HowItWorks";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 md:py-24 space-y-24">
      <Hero />
      <WhyCards />
      <ExampleInsights />
      <HowItWorks />
      <Waitlist />
      <Footer />
    </main>
  );
}
